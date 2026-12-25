/* Starlight Carol. Independent full-resolution WebGL 2 renderer.
   Public contract: new CarolRenderer(canvas), await init(), draw(v10Score).
   The caller chooses the 16:9 canvas backing resolution. */
(() => {
  'use strict';

  const vertex='#version 300 es\n'+
    'out vec2 vUV; void main(){vUV=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(vUV*2.-1.,0.,1.);}';
  const passHead='#version 300 es\nprecision highp float;\nprecision highp sampler2D;\n'+
    'in vec2 vUV; uniform sampler2D tex; out vec4 fragColor;\n';
  // Box prefilter prevents subpixel lights from pulsing as they cross the
  // half-resolution glow grids. A separable Gaussian then filters both axes.
  const reduce=passHead+
    'uniform vec2 offsetUV; void main(){vec2 a=offsetUV,b=offsetUV*vec2(1.,-1.);'+
    'fragColor=.25*(texture(tex,vUV+a)+texture(tex,vUV-a)+texture(tex,vUV+b)+texture(tex,vUV-b));}';
  function gaussian(sigma) {
    // Fold neighbouring coefficients into one exact bilinear tap.
    const r=2*Math.ceil(sigma*1.5), f=i=>Math.exp(-.5*i*i/(sigma*sigma));
    let total=1;
    for(let i=1;i<=r;i++) total+=2*f(i);
    let src=passHead+'uniform vec2 offsetUV; void main(){vec4 c=texture(tex,vUV)*'+(1/total).toFixed(10)+';\n';
    for(let i=1;i<r;i+=2){
      const w=f(i)+f(i+1), q=(i+f(i+1)/w).toFixed(8);
      src+='c+=(texture(tex,vUV+offsetUV*'+q+')+texture(tex,vUV-offsetUV*'+q+'))*'+(w/total).toFixed(10)+';\n';
    }
    return src+'fragColor=c;}';
  }
  async function raw(name,w,h) {
    const res=await fetch(name);
    if(!res.ok)throw Error('Cannot load '+name);
    const bytes=new Uint8Array(await res.arrayBuffer());
    if(bytes.byteLength!==w*h*4)throw Error('Unexpected sample count in '+name);
    return bytes;
  }
  class CarolRenderer {
    constructor(canvas) {
      this.canvas=canvas;

      this.gl=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,
        preserveDrawingBuffer:false,powerPreference:'high-performance',premultipliedAlpha:false});
      if(!this.gl)throw Error('WebGL 2 unavailable');
      const gl=this.gl;
      this.compact=!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
      this.maxSize=gl.getParameter(gl.MAX_TEXTURE_SIZE);
      this.maxSprite=gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE)[1];
      this.disposed=false;
      gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.disable(gl.DITHER);
      gl.clearColor(0,0,0,0);
      this.vao=gl.createVertexArray(); gl.bindVertexArray(this.vao);
      this.data=new Float32Array(29);
      this.programs=[];this.textures=[];this.framebuffers=[];
    }
    program(vs,fs,label) {
      const g=this.gl,p=g.createProgram();
      if(this.compact)fs=fs.replace('#version 300 es','#version 300 es\n#define COMPACT_BUFFER');
      for (const [kind,src] of [[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]]) {
        const shader=g.createShader(kind);
        g.shaderSource(shader,src);g.compileShader(shader);
        if(!g.getShaderParameter(shader,g.COMPILE_STATUS)){
          throw Error(label+' '+(kind===g.VERTEX_SHADER?'vertex':'fragment')+'\n'+g.getShaderInfoLog(shader));
        }
        g.attachShader(p,shader);g.deleteShader(shader);
      }
      g.linkProgram(p);
      if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(label+'\n'+g.getProgramInfoLog(p));
      this.programs.push(p);
      g.useProgram(p);
      const u={};
      for(const k of ['uScene','uSpell','uArt','uFrost','uPalette','uView','uPilot','offsetUV','uHeight','uStageFit','uPoints','sStrideA','sStrideB','sWeave'])
        u[k]=g.getUniformLocation(p,k);
      return {p,u};
    }
    texture(filter) {
      const g=this.gl,t=g.createTexture();
      this.textures.push(t);
      g.bindTexture(g.TEXTURE_2D,t);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,filter);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,filter);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
      return t;
    }
    photo(el,premul=false) {
      const g=this.gl,t=this.texture(g.LINEAR);
      g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);
      g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,premul);
      g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);
      g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,el);
      g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);
      g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
      return t;
    }
    samples(bytes,w,h) {
      const g=this.gl,t=this.texture(g.NEAREST);
      g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,w,h,0,g.RGBA,g.UNSIGNED_BYTE,bytes);
      return t;
    }
    surface(w,h) {
      const g=this.gl, t=this.texture(g.LINEAR), fb=g.createFramebuffer();
      this.framebuffers.push(fb);
      g.texStorage2D(g.TEXTURE_2D,1,this.compact?g.RGBA8:g.RGBA16F,w,h);
      g.bindFramebuffer(g.FRAMEBUFFER,fb);
      g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);
      if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('Incomplete UHD render surface');
      return {t,fb,w,h};
    }
    async init() {
      const g=this.gl, src=window.CarolGLSL;
      if(!src)throw Error('Load shaders.js before renderer.js');
      const village=new Image();
      village.src='images/village_uhd.png';
      const assets=await Promise.all([raw('data/stride_hi.bin',1024,768),raw('data/stride_lo.bin',1024,768),raw('data/weave.bin',1024,48),village.decode()]);
      if(this.disposed || g.isContextLost())throw Error('Renderer no longer available');
      this.tree=this.program(src.firVert,src.firFrag,'tree');
      this.sleigh=this.program(src.sleighVert,src.sleighFrag,'sleigh');
      g.uniform1i(this.sleigh.u.sStrideA,0);
      g.uniform1i(this.sleigh.u.sStrideB,1);
      g.uniform1i(this.sleigh.u.sWeave,2);
      this.sky=this.program(vertex,src.skyFrag,'sky');
      g.uniform1iv(g.getUniformLocation(this.sky.p,'sTD2DInputs[0]'),Int32Array.of(0,1,2,3,4,5,6));
      this.reduce=this.program(vertex,reduce,'prefilter');
      const [hi,lo,weave]=assets;
      this.stepA=this.samples(hi,1024,768);this.stepB=this.samples(lo,1024,768);
      this.weave=this.samples(weave,1024,48);
      const villageWidth=Math.min(this.maxSize,Math.max(1280,this.canvas.width));
      if(village.naturalWidth>villageWidth){
        const town=document.createElement('canvas');
        town.width=villageWidth; town.height=Math.round(villageWidth*9/16);
        const ctx=town.getContext('2d');
        ctx.imageSmoothingQuality='high';
        ctx.drawImage(village,0,0,town.width,town.height);
        this.village=this.photo(town,true);
        town.width=town.height=1;
      }else this.village=this.photo(village,true);
      this.assetTextures=this.textures.length;
      this.scenePrograms=this.programs.length;
      this.resize();
      return this;
    }
    resize(){
      const g=this.gl,W=this.canvas.width,H=this.canvas.height;
      if(W<1||H<1||W>this.maxSize||H>this.maxSize||W!==g.drawingBufferWidth||H!==g.drawingBufferHeight)
        throw Error('Cannot allocate frame '+W+' x '+H);
      // Reallocate only targets. Particle samples and materials are shared across sizes.
      g.bindFramebuffer(g.FRAMEBUFFER,null);
      this.framebuffers.splice(0).forEach(f=>g.deleteFramebuffer(f));
      this.textures.splice(this.assetTextures).forEach(t=>g.deleteTexture(t));
      this.programs.splice(this.scenePrograms).forEach(p=>g.deleteProgram(p));
      const w=Math.min(1280,Math.ceil(W/2)),h=Math.min(720,Math.ceil(H/2));
      const w2=Math.ceil(w/2),h2=Math.ceil(h/2);
      this.halo=this.program(vertex,gaussian(Math.max(.65,3.3*h/720)),'halo');
      this.haze=this.program(vertex,gaussian(Math.max(.65,6.65*h2/360)),'haze');
      this.vapor=this.program(vertex,gaussian(Math.max(.65,4.2*h2/360)),'vapor');
      this.fir=this.surface(W,H);this.team=this.surface(W,H);
      this.aura=this.surface(w,h);this.gleam=this.surface(w,h);
      this.mist=this.surface(w2,h2);this.glow=this.surface(w2,h2);
      this.tmp1=this.surface(w,h);this.tmp2=this.surface(w2,h2);
      g.bindFramebuffer(g.FRAMEBUFFER,null);
      this.layers=[this.fir.t,this.aura.t,this.mist.t,this.team.t,this.gleam.t,this.glow.t,this.village];
      this.points=H<=1080 && this.maxSprite>=Math.ceil(35*H/640)+1;
      this.width=W; this.height=H;
      if(g.getError()!==g.NO_ERROR)throw Error('Insufficient WebGL resources');
    }
    score(program,ride) {
      const g=this.gl,v=this.data,u=program.u;
      g.useProgram(program.p);
      g.uniform4fv(u.uScene,v,0,4);g.uniform4fv(u.uSpell,v,4,4);
      g.uniform4f(u.uArt,v[8],ride?v[24]:v[9],v[10],v[11]);
      g.uniform4fv(u.uFrost,v,12,4);g.uniform4fv(u.uPalette,v,16,4);g.uniform4fv(u.uView,v,20,4);
      g.uniform4fv(u.uPilot,v,25,4);
    }
    bind(slot,t) {
      const g=this.gl;
      g.activeTexture(g.TEXTURE0+slot);g.bindTexture(g.TEXTURE_2D,t);
    }
    pass(source,dest,shader,dx,dy) {
      const g=this.gl;
      this.bind(0,source.t);
      g.bindFramebuffer(g.FRAMEBUFFER,dest.fb);g.viewport(0,0,dest.w,dest.h);
      g.useProgram(shader.p);g.uniform2f(shader.u.offsetUV,dx/dest.w,dy/dest.h);
      g.drawArrays(g.TRIANGLES,0,3);
    }
    bloom(source,dest,temp,shader) {
      this.pass(source,dest,this.reduce,.25,.25);
      this.pass(dest,temp,shader,1,0);
      this.pass(temp,dest,shader,0,1);
    }
    draw(values) {
      const g=this.gl;
      if(this.disposed||g.isContextLost())return;
      if(this.width!==this.canvas.width || this.height!==this.canvas.height)this.resize();
      const W=this.width,H=this.height;
      this.data.set(values);this.data[8]=0;
      g.bindVertexArray(this.vao);
      g.viewport(0,0,W,H);
      g.enable(g.BLEND);g.blendEquation(g.FUNC_ADD);
      g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
      g.bindFramebuffer(g.FRAMEBUFFER,this.fir.fb);
      g.clear(g.COLOR_BUFFER_BIT);
      this.score(this.tree,false);
      // Dense sparks need one vertex each. Ribbon and baubles retain true quad geometry.
      const u=this.tree.u;
      g.uniform1f(u.uHeight,this.points?H:0);
      if(this.points){
        g.uniform1i(u.uPoints,1);g.drawArrays(g.POINTS,0,176000);
        g.uniform1i(u.uPoints,0);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,23180);
      }else g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,199180);
      g.blendFunc(g.ONE,g.ONE);
      g.bindFramebuffer(g.FRAMEBUFFER,this.team.fb);
      g.clear(g.COLOR_BUFFER_BIT);
      this.score(this.sleigh,true);
      this.bind(0,this.stepA);this.bind(1,this.stepB);this.bind(2,this.weave);
      const visible=this.data[1]<.58;
      if(visible){
        const v=this.sleigh.u,count=this.data[27]<0 || this.data[27]>3?57344:70400;
        g.uniform1f(v.uStageFit,Math.min(1,innerWidth*1.155/Math.max(1,this.canvas.clientWidth)));
        g.uniform1f(v.uHeight,H);g.uniform1i(v.uPoints,+this.points);
        if(this.points)g.drawArrays(g.POINTS,0,count);
        else g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,count);
      }
      g.disable(g.BLEND);
      this.bloom(this.fir,this.aura,this.tmp1,this.halo);
      this.bloom(this.aura,this.mist,this.tmp2,this.haze);
      if(visible){
        this.bloom(this.team,this.gleam,this.tmp1,this.halo);
        this.bloom(this.gleam,this.glow,this.tmp2,this.vapor);
      }else{
        g.bindFramebuffer(g.FRAMEBUFFER,this.gleam.fb);g.clear(g.COLOR_BUFFER_BIT);
        g.bindFramebuffer(g.FRAMEBUFFER,this.glow.fb);g.clear(g.COLOR_BUFFER_BIT);
      }
      g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,W,H);
      this.score(this.sky,true);
      for(let i=0;i<this.layers.length;i++)this.bind(i,this.layers[i]);
      g.drawArrays(g.TRIANGLES,0,3);
      g.activeTexture(g.TEXTURE0);
    }
    dispose() {
      if(this.disposed)return;
      this.disposed=true;
      const g=this.gl;
      this.framebuffers.forEach(f=>g.deleteFramebuffer(f));
      this.programs.forEach(p=>g.deleteProgram(p));
      this.textures.forEach(t=>g.deleteTexture(t));
      g.deleteVertexArray(this.vao);
    }
  }
  window.CarolRenderer=CarolRenderer;
})();
