// Imported only on request. Both inference paths use the same local assets.
const asset = path => new URL(path, import.meta.url).href;

export async function createDetector() {
  const {FilesetResolver, HandLandmarker} = await import('./vision_bundle.js');
  const files = await FilesetResolver.forVisionTasks(asset('.').slice(0,-1));
  return HandLandmarker.createFromOptions(files, {
    baseOptions: {
      modelAssetPath: asset('./hand_landmarker.task'),
      delegate: 'CPU'
    },
    runningMode: 'VIDEO',
    numHands: 1,
    minHandDetectionConfidence: .39,
    minHandPresenceConfidence: .39,
    minTrackingConfidence: .42
  });
}

// At most one transferred frame at a time. No queue if detection runs slowly.
function backgroundDetector() {
  const worker = new Worker(asset('./tracker.js'));
  let pending, closed = false;
  function close() {
    if (closed) return;
    closed = true;
    worker.terminate();
    pending?.reject(new Error('worker'));
  }
  function reply(timeout) {
    return new Promise((resolve, reject) => {
      if (closed) return reject(new Error('worker'));
      const timer = setTimeout(close, timeout);
      pending = {
        resolve(value) { clearTimeout(timer); pending = null; resolve(value); },
        reject(error) { clearTimeout(timer); pending = null; reject(error); }
      };
    });
  }
  worker.onerror = worker.onmessageerror = close;
  worker.onmessage = ({data}) => {
    if (data.error) close();
    else pending?.resolve(data.points);
  };
  return {
    ready: reply(40000),
    read(image, time) {
      const result = reply(4000);
      try { worker.postMessage({image, time}, [image.data.buffer]); }
      catch { close(); }
      return result;
    },
    close
  };
}

const stopTracks = stream => stream?.getTracks().forEach(t => t.stop());
const browserHint = '请在系统浏览器中打开，或直接触控。';
function cameraMessage(error) {
  switch (error.name) {
    case 'NotAllowedError':
    case 'SecurityError':
      return '未获相机权限，请在浏览器中允许访问。';
    case 'NotReadableError':
    case 'AbortError':
      return '相机可能被占用，请关闭其他相机应用后再试。';
    case 'NotFoundError':
    case 'DevicesNotFoundError':
      return '未找到可用相机，可以直接触控。';
    default: return browserHint;
  }
}

export class HandInput {
  constructor({onPoints = () => {}, onStatus = () => {}} = {}) {
    this.onPoints = onPoints;
    this.onStatus = onStatus;
    this.aspect = 16 / 9;
    this.session = null;
  }
  stop() {
    this.release();
    this.onStatus('off', '');
  }
  release() {
    const s = this.session;
    if (!s) return;
    this.session = null;
    document.removeEventListener('visibilitychange', s.hidden);
    window.removeEventListener('pagehide', s.exit);
    cancelAnimationFrame(s.raf);
    clearTimeout(s.timer);
    s.track?.removeEventListener('ended', s.ended);
    stopTracks(s.stream);
    if (s.video) {
      s.video.pause();
      s.video.srcObject = null;
    }
    if (s.canvas) s.canvas.width = s.canvas.height = 0;
    s.worker?.close();
    try { s.model?.close(); } catch { /* Already released by the browser. */ }
    this.onPoints([]);
  }
  fail(s, message) {
    if (s !== this.session) return;
    this.release();
    this.onStatus('error', message);
  }
  async start() {
    this.release();
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      this.onStatus('error', browserHint);
      return false;
    }
    const s = this.session = {lastFrame: -1, lastScan: -Infinity};
    s.exit = () => { if (this.session === s) this.stop(); };
    s.hidden = () => { if (document.hidden && s.stream) s.exit(); };
    s.ended = () => this.fail(s, '相机已断开，请重新开启。');
    window.addEventListener('pagehide', s.exit);
    document.addEventListener('visibilitychange', s.hidden);
    this.onStatus('loading', '等待相机授权…');
    let loadingModel = false;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {facingMode: {ideal: 'user'}, width: {ideal: 640},
                height: {ideal: 480}, frameRate: {ideal: 30}},
        audio: false
      });
      if (s !== this.session) { stopTracks(stream); return false; }
      s.stream = stream;
      if (document.hidden) { this.stop(); return false; }
      s.track = stream.getVideoTracks()[0];
      if (!s.track || s.track.readyState === 'ended') { s.ended(); return false; }
      s.track.addEventListener('ended', s.ended);
      // The detached inline video and canvas never enter the document.
      const video = s.video = document.createElement('video');
      video.muted = video.playsInline = video.autoplay = true;
      video.setAttribute('playsinline', '');
      video.setAttribute('webkit-playsinline', '');
      video.srcObject = stream;
      s.timer = setTimeout(() => this.fail(s, browserHint), 12000);
      await video.play();
      clearTimeout(s.timer);
      if (s !== this.session) return false;
      loadingModel = true;
      this.onStatus('loading', '正在载入手势识别…');
      s.canvas = document.createElement('canvas');
      s.ctx = s.canvas.getContext('2d', {alpha: false, willReadFrequently: true});
      if (!s.ctx) throw new Error('canvas');
      try {
        s.worker = backgroundDetector();
        await s.worker.ready;
      } catch {
        if (!await this.localDetector(s)) return false;
      }
      if (s !== this.session) return false;
      this.resize(s);
      this.onStatus('active', '');
      s.lastVideo = performance.now();
      s.raf = requestAnimationFrame(t => this.scan(s, t));
      return true;
    } catch (error) {
      this.fail(s, loadingModel ? '手势识别加载失败，请重试或直接触控。' : cameraMessage(error));
      return false;
    }
  }
  async localDetector(s) {
    if (s !== this.session) return false;
    s.worker?.close();
    s.worker = null;
    s.timer = setTimeout(() => this.fail(s, '手势识别加载超时，请稍后重试。'), 40000);
    const model = await createDetector();
    clearTimeout(s.timer);
    if (s !== this.session) { model.close(); return false; }
    s.model = model;
    return true;
  }
  resize(s) {
    const {videoWidth: w, videoHeight: h} = s.video;
    if (!w || !h) return false;
    this.aspect = w / h;
    const scale = Math.min(1, 640 / Math.max(w, h));
    const width = Math.round(w * scale), height = Math.round(h * scale);
    if (s.canvas.width !== width || s.canvas.height !== height) {
      s.canvas.width = width;
      s.canvas.height = height;
    }
    s.ctx.setTransform(-1, 0, 0, 1, width, 0);
    return true;
  }
  async scan(s, time) {
    if (s !== this.session) return;
    try {
      const video = s.video;
      const id = video.getVideoPlaybackQuality?.().totalVideoFrames || video.currentTime;
      if (video.readyState >= 2 && id !== s.lastFrame &&
          time - s.lastScan >= (s.worker ? 30 : 62) && this.resize(s)) {
        s.lastFrame = id;
        s.lastScan = time;
        const {width, height} = s.canvas;
        s.ctx.drawImage(video, 0, 0, width, height);
        let points;
        if (s.worker) {
          try { points = await s.worker.read(s.ctx.getImageData(0, 0, width, height), time); }
          catch {
            if (!await this.localDetector(s)) return;
          }
        }
        if (s !== this.session) return;
        if (s.model) points = s.model.detectForVideo(s.canvas, time).landmarks[0];
        s.lastVideo = performance.now();
        this.onPoints(points?.length === 21 ? points : []);
      } else if (time - s.lastVideo > 8000) {
        this.fail(s, browserHint);
        return;
      }
    } catch {
      this.fail(s, '手势识别中断，请重新开启或直接触控。');
      return;
    }
    if (s === this.session) s.raf = requestAnimationFrame(t => this.scan(s, t));
  }
}
