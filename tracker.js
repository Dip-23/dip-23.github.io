// Classic worker for the local WASM loader's importScripts call.
import('./hand.js').then(api => api.createDetector()).then(model => {
  self.onmessage = ({data}) => {
    try {
      const points = model.detectForVideo(data.image, data.time).landmarks[0] || [];
      self.postMessage({points});
    } catch {
      self.postMessage({error: true});
    }
  };
  self.postMessage({ready: true});
}).catch(() => self.postMessage({error: true}));
