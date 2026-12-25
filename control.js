// Starlight Carol, v10. Same timebase, normalized landmarks and 29 shader
// channels as conductor.py and gesture.py. All clocks are in seconds.
(() => {
  'use strict';
  const TAU = Math.PI * 2, LAP = 7.5, LOOP = 22.5;
  const {abs, min, max, exp, sin, cos, floor, sqrt} = Math;
  const clamp = (x, a = 0, b = 1) => max(a, min(b, x));
  const mix = (a,b,u) => a + (b-a)*u;
  const mod = (x,n) => x < 0 ? ((x % n)+n)%n : x%n;
  const pulse = (t, c, w) => exp(-(((t-c)/w)**2));
  function ease(a,b,x) {
    const v = clamp((x-a)/(b-a));
    return v*v*(3-2*v);
  }
  function damp(pos,v,target,omega,dt) {
    const d = pos-target, h = v+omega*d, k = exp(-omega*dt);
    return [target+(d+h*dt)*k, (v-omega*h*dt)*k];
  }
  const events = [[2.34375,'sleigh'],[5.625,'parcel'],[6.09375,'shimmer'],
    [7.03125,'scatter'],[9.84375,'crystal'],[12.75,'gather'],[15,'bell'],
    [15.46875,'meteor'],[17.34375,'sleigh'],[20.625,'parcel'],[21.09375,'shimmer']];
  function cues(t) {
    const w = TAU*t/LOOP, ride = t%LAP;
    const orb = ease(7.03125,8.47,t)*(1-ease(12.75,15,t));
    const flake = ease(9.84375,11.5,t);
    const light = pulse(t,11.52,.38)+pulse(t,12.22,.29);
    const spin = .15+TAU*(t<14.97 ? 2*ease(7.03125,14.97,t) : 0);
    const angle = .20*(t-11.6)+.21*sin((t-11.6)*1.21);
    const flash = pulse(t,15.03,.43)+.20*pulse(t,15.87,.34);
    const blue = ease(6.09375,6.88,t)-ease(21.09375,21.88,t);
    const shine = pulse(t,6.09375+.32,.21)+pulse(t,21.09375+.32,.21);
    const pitch = .075*sin(3*w), zoom = 1+.024*sin(4*w)-.025*(1-cos(2*w));
    return [t,orb,spin,flash,.5,.5,0,(t-12.75)/2.25,1,.5+.37*sin(w-2),1,1,
      flake,light,t-15.46875,angle,1-blue,blue,0,shine,pitch,zoom,0,0,ride,0,1,ride-4.575,0];
  }

  function measure(pts,aspect) {
    if (!pts || pts.length!==21) return null;
    for (const p of pts) {
      if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y)
          || p.x<-.35 || p.x>1.35 || p.y<-.35 || p.y>1.35) return null;
    }
    const dist = (i,j) => Math.hypot((pts[i].x-pts[j].x)*aspect,pts[i].y-pts[j].y);
    const width = max(dist(5,17),dist(0,9)*.81);
    if (width<.045) return null;
    const ratios = [8,12,16,20].map(i => dist(0,i)/max(dist(0,i-2),.006));
    const center = k => (pts[0][k]+pts[5][k]+pts[9][k]+pts[13][k]+pts[17][k])*.2;
    return {ratios, gap:dist(4,8)/width, x:clamp(center('x')), y:clamp(1-center('y')), width};
  }
  class Recognizer {
    constructor() {
      Object.assign(this,{mode:'none',candidate:'',event:'',hold:'',seen:-90,since:-90,
        fired:-90,lastPalm:-90,count:0,x:.5,y:.5,width:.22,pts:null,palm:false,
        vx:0,sampleTime:.065,generation:0});
    }
    step(pts,now,aspect) {
      this.event='';
      const fresh = pts!=null, m = fresh ? measure(pts,aspect) : null;
      const age = now-this.seen;
      if (age>.26) { this.candidate=''; this.count=0; }
      if (age>.49) { this.mode='none'; this.hold=''; this.pts=null; }
      if (!m) {
        if (fresh || age>max(.118,1.65*this.sampleTime)) this.palm=false;
        return;
      }
      if (age<.23) this.sampleTime+=.18*(max(.02,age)-this.sampleTime);
      this.seen=now;
      this.pts=pts;
      const {ratios,gap,x,y,width} = m;
      const tight = gap<(this.mode==='pinch' ? .39 : .29);
      const up = ratios.slice(1).filter(v=>v>1.145).length;
      let raw = 'neutral';
      if (tight && up>=2) raw='pinch';
      else if (max(...ratios)<(this.mode==='fist' ? 1.14 : 1.105)) raw='fist';
      else if (min(...ratios)>(this.palm ? 1.105 : 1.145) && !tight) raw='palm';
      if (raw!==this.candidate) {
        this.candidate=raw; this.since=now; this.count=0;
      }
      this.count++;
      if (raw==='palm') {
        const dt=now-this.lastPalm;
        if (dt>.19 || (!this.palm && this.count===1) || abs(x-this.x)>.30) {
          this.x=x; this.y=y; this.width=width; this.vx=0; this.generation++;
        } else {
          const prev=this.x, rate=16+min(21,abs(x-prev)*290);
          this.x=mix(this.x,x,1-exp(-rate*dt));
          this.y=mix(this.y,y,1-exp(-15*dt));
          this.width=mix(this.width,width,1-exp(-10*dt));
          const speed=clamp((this.x-prev)/max(.012,dt),-1.8,1.8);
          this.vx=mix(this.vx,speed,1-exp(-14*dt));
        }
        this.lastPalm=now;
      } else if (now-this.lastPalm>.065 || raw==='pinch' || raw==='fist') this.palm=false;
      if (this.count>=2 && now-this.since>={palm:.061,neutral:.13,pinch:.205,fist:.245}[raw]) {
        this.mode=raw; this.palm=raw==='palm';
        if (raw!==this.hold) {
          this.hold=raw;
          if ((raw==='pinch' || raw==='fist') && now-this.fired>.48) {
            this.event=raw; this.fired=now;
          }
        }
      }
    }
  }
  class CarolControl {
    constructor(onSound=()=>{}) {
      Object.assign(this,{onSound,enabled:true,cam:false,aspect:16/9,auto:false,lettering:true,
        warmth:0,glow:1,last:0,origin:0,shoot:-10,lastdemo:-1,history:Object.create(null),
        reader:new Recognizer(),scene:0,theme:0,phase:0,flake:0,begin:-100,p0:0,f0:0,bell:true,
        palette:[1,0,0],colors:[1,0,0],dye:-100,peak:0,tip:null,tipSeen:-90,
        px:.5,py:.5,trailx:.5,traily:.5,touch:0,meteorDue:null,giftLift:0,passed:-99,trail:[]});
      this.resetRide();
    }
    resetRide() {
      Object.assign(this,{flight:0,finish:null,speed:1,free:5,helm:'',altitude:0,climb:0,
        altTarget:0,giftStart:-100,landing:false,spin:0,pitch:0,zoom:1,yaw:0,lift:0,size:1,
        velocity:0,source:'',pv:0,zv:0});
    }
    sound(name,now) {
      if (now-(this.history[name] ?? -100)<.48) return;
      this.history[name]=now;
      this.onSound(name);
    }
    select(target,now) {
      if (this.scene===target) return;
      Object.assign(this,{scene:target,begin:now,p0:this.phase,f0:this.flake,peak:this.phase,
        bell:false,meteorDue:target===0 ? now+2.53 : null,source:'',helm:'',finish:null,
        velocity:0,landing:false,giftStart:-100});
      if (target===0) { this.resetRide(); this.flight=-2.25; this.passed=-99; }
      this.sound(['gather','scatter','crystal'][target],now);
    }
    recolor(now) {
      this.theme=1-this.theme; this.dye=now; this.colors=this.palette.slice();
      this.sound('shimmer',now);
    }
    camera(now,points,mouse,dt) {
      const cam=this.enabled && !this.auto;
      if (cam!==this.cam) {
        this.cam=cam; this.reader=new Recognizer(); this.tip=null; this.touch=0;
      }
      const r=this.reader;
      if (cam) {
        r.step(points,now,this.aspect);
        if (points && points.length===21 && Number.isFinite(points[8]?.x) && Number.isFinite(points[8]?.y)) {
          this.tip={x:clamp(points[8].x),y:clamp(1-points[8].y)};
          this.tipSeen=now;
        }
        if (now-this.tipSeen>=.2) this.tip=null;
      }
      const tracked=cam && !mouse && this.tip && r.pts;
      let bright=0;
      if (tracked) {
        const x=.025+.95*clamp(.5+1.28*(this.tip.x-.5));
        const y=.052+.95*clamp(.5+1.07*(this.tip.y-.5));
        if (this.touch<.035) { this.px=this.trailx=x; this.py=this.traily=y; }
        this.px=mix(this.px,x,1-exp(-21*dt));
        this.py=mix(this.py,y,1-exp(-21*dt));
        bright=r.palm ? .60 : (r.mode==='fist'||r.mode==='pinch') ? .09 : .23;
      }
      this.trailx=mix(this.trailx,this.px,1-exp(-6*dt));
      this.traily=mix(this.traily,this.py,1-exp(-6*dt));
      this.touch=mix(this.touch,bright,1-exp(-14*dt));
      if (!tracked && this.touch<.002) this.touch=0;
    }
    orbit(source,x,y,width,dt) {
      let v=this.velocity;
      if (source!==this.source) {
        if (source) Object.assign(this,{startx:x,starty:y,startw:width,base:this.spin+v*.052,
          high:this.pitch,near:this.zoom,yaw:this.spin,lift:this.pitch,size:this.zoom});
        this.source=source;
      }
      if (source) {
        this.yaw=this.base-8.25*(x-this.startx);
        this.lift=clamp(this.high-.55*(y-this.starty),-.156,.17);
        const f=Math.log(max(.02,width)/max(.02,this.startw));
        const factor=Math.sign(f)*max(0,abs(f)-.059);
        this.size=clamp(this.near*exp(.5*factor),.845,1.09);
        const target=this.spin+clamp(this.yaw-this.spin,-.72,.72);
        [this.spin,v]=damp(this.spin,v,target,23,dt);
      } else {
        const drag=2.15+2.65*exp(-abs(v)*1.7), k=exp(-drag*dt);
        this.spin+=v*(1-k)/drag; v*=k;
      }
      this.velocity=abs(v)>.0002 ? v : 0;
      [this.pitch,this.pv]=damp(this.pitch,this.pv,this.lift,17,dt);
      [this.zoom,this.zv]=damp(this.zoom,this.zv,this.size,13,dt);
    }
    pilot(source,x,y,dt,now) {
      const prev=this.flight;
      let v=max(0,this.speed), finish=this.finish, energy=0;
      if (source) {
        if (source!==this.helm) {
          this.helm=source; this.altBase=this.altitude; this.startY=y; this.trail=[];
        }
        this.free=0;
        const path=this.trail;
        while (path.length && now-path[0][0]>=.95) path.shift();
        path.push([now,x]);
        if (path.length>150) path.shift();
        let low=x, high=x, nearLow=x, nearHigh=x;
        for (const [stamp,px] of path) {
          low=min(low,px); high=max(high,px);
          if (now-stamp<.22) { nearLow=min(nearLow,px); nearHigh=max(nearHigh,px); }
        }
        const width=high-low, recent=nearHigh-nearLow;
        energy=ease(.012,.120,recent);
        if (finish===null && width>=.052 && recent>.009) finish=prev+LAP;
        else if (finish!==null && finish-prev<.43 && recent>.032 && width>.067) finish+=LAP;
        this.altTarget=clamp(this.altBase+.63*(y-this.startY),-.065,.155);
      } else {
        this.helm=''; this.free+=dt;
        if (this.free>.6) this.altTarget*=exp(-2.7*dt);
      }
      const cruise=ease(.44,1.32,this.free);
      let desired=cruise, rate=source ? 14 : 4.5, remaining=0, brake=0;
      if (finish!==null) {
        remaining=max(0,finish-prev);
        brake=sqrt(2*3.15*remaining);
        desired=min(1.24+.79*energy,max(cruise,brake));
        rate=desired>v ? 9.8 : 4.65;
      }
      const decay=exp(-rate*dt);
      const step=desired*dt+(v-desired)*(1-decay)/rate;
      v=desired+(v-desired)*decay;
      if (finish!==null && cruise<.999 && brake<desired+.65)
        v=min(v,max(cruise,sqrt(6.3*max(0,remaining-step))));
      let pos=prev+max(0,step);
      if (finish!==null && pos>=finish-1e-6) {
        if (cruise<.999) { pos=finish; v=cruise; }
        finish=null; this.trail=[];
      }
      this.finish=finish; this.flight=pos; this.speed=v;
      [this.altitude,this.climb]=damp(this.altitude,this.climb,this.altTarget,13,dt);
      const crossed=mark=>floor((prev-mark)/LAP)!==floor((pos-mark)/LAP);
      if (crossed(2.34375) && now-this.passed>2.7) {
        this.sound('sleigh',now); this.passed=now;
      }
      if (crossed(4.575) && now-this.giftStart>3.3 && this.phase<.14) {
        this.giftStart=now; this.giftLift=this.altitude; this.landing=true;
      }
      if (this.landing && now-this.giftStart>=1.05) {
        this.landing=false; this.sound('parcel',now);
      }
    }
    move(mouse,dt,now) {
      let source='',x=.5,y=.5,width=1;
      const r=this.reader;
      if (mouse) { source='mouse'; x=mouse.x; y=mouse.y; }
      else if (this.cam && r.palm) {
        const ahead=clamp(now-r.lastPalm,0,.042);
        source='palm'+r.generation;
        x=r.x+r.vx*ahead; y=r.y; width=r.width;
      }
      if (this.scene===0) this.pilot(source,x,y,dt,now);
      else this.orbit(source,x,y,width,dt);
    }
    live(now) {
      const age=now-this.begin, scene=this.scene;
      const blend=ease(0,[2.25,1.56,1.70][scene],age);
      this.phase=mix(this.p0,Number(scene!==0),blend);
      this.flake=scene ? mix(this.f0,Number(scene===2),blend) : blend<1 ? this.f0 : 0;
      const progress=scene===0 ? min(3,age/2.25) : -2;
      if (progress>=1 && !this.bell) { this.sound('bell',now); this.bell=true; }
      if (this.meteorDue!==null && now>=this.meteorDue) {
        this.meteorDue=null;
        if (now-this.shoot>1.35) { this.shoot=now; this.sound('meteor',now); }
      }
      const ageD=now-this.dye;
      const blue=mix(this.colors[1],this.theme,ease(0,.76,ageD));
      this.palette=[1-blue,blue,0];
      const shine=pulse(ageD,.32,.215);
      const flash=pulse(progress,1,.17)+.20*pulse(now-this.shoot,.59,.34);
      const glow=Number(scene===2)*pulse(age,1.72,.41)+.47*shine;
      return [now%LOOP,this.phase,this.spin,flash,this.px,this.py,this.touch,progress,
        1,.42,this.peak,1,this.flake,glow,min(2,now-this.shoot),this.spin,...this.palette,
        shine,this.pitch,this.zoom,this.trailx,this.traily,mod(this.flight,LAP),
        this.altitude,this.speed,min(4,now-this.giftStart),this.giftLift];
    }
    step(now,points=null,mouse=null,keys=new Set()) {
      const dt=clamp(now-this.last,0,.125);
      this.last=now;
      const oldAuto=this.auto;
      if (keys.has('a')) this.auto=!this.auto;
      if (keys.has('t')) this.lettering=!this.lettering;
      if (keys.has('k')) { this.reader=new Recognizer(); this.source=''; this.tip=null; this.touch=0; }
      if (mouse || ['h','k','c','1','2','3','r','d','n'].some(k=>keys.has(k))) this.auto=false;
      this.camera(now,points,mouse,dt);
      if (oldAuto!==this.auto) {
        this.origin=now; this.lastdemo=-1; this.source=''; this.velocity=0;
      }
      const event=this.cam && !mouse ? this.reader.event : '';
      if (keys.has('s')) { this.shoot=now; this.sound('meteor',now); }
      let values;
      if (this.auto) {
        const stamp=(now-this.origin)%LOOP;
        values=cues(stamp);
        const prev=stamp>=this.lastdemo ? this.lastdemo : -1;
        for (const [t,name] of events) if (prev<t && t<=stamp) this.sound(name,now);
        this.lastdemo=stamp;
        if (now-this.shoot<1.5) values[14]=now-this.shoot;
      } else {
        if (event==='fist' || keys.has('n')) this.select((this.scene+1)%3,now);
        for (let i=0;i<3;i++) if (keys.has(String(i+1))) this.select(i,now);
        if (event==='pinch' || keys.has('c')) this.recolor(now);
        if (keys.has('r')) { this.resetRide(); this.free=3; }
        this.move(mouse,dt,now);
        values=this.live(now);
      }
      values[8]=Number(this.lettering);
      values[9]=clamp(values[9]+this.warmth);
      values[11]=this.glow;
      return values;
    }
  }
  window.CarolControl=CarolControl;
})();
