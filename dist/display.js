/* HM 207 input model and vector CRT. All geometry is in SVG units (37 per cm). */
'use strict';
window.CRT = class CRT {
  constructor() {
    this.nodes = Object.fromEntries('trace hot court netLine netHot core light spot geometry tail blurSize bloom'.split(' ').map(id=>[id,document.getElementById(id)]));
    this.history=[];
    this.phase=0;
    this.lastReady='';
    this.beamSettings=null;
    this.courtPath=this.netPath=null;
    this.segments=[];
    for(let i=0;i<30;i++) {
      const p=document.createElementNS('http://www.w3.org/2000/svg','path');
      p.setAttribute('fill','none');
      this.nodes.tail.appendChild(p);
      this.segments.push(p);
    }
    this.nodes.geometry.setAttribute('stroke','var(--beam)');
    this.nodes.geometry.setAttribute('fill','var(--beam)');
    this.nodes.geometry.setAttribute('stroke-linecap','round');
    for (const path of [this.nodes.hot,this.nodes.netHot]) {
      path.setAttribute('stroke','var(--hot)');
      path.setAttribute('stroke-linecap','round');
    }
  }
  clear() { this.history.length=0; this.lastReady=''; }
  sample(m) {
    const h=this.history;
    if (!h.length || m.time-h.at(-1).time >= .015) h.push({time:m.time,x:m.x,y:m.y});
    if (h.length>32) h.shift();
  }
  draw(m,p,dt) {
    const n=this.nodes, ext=p.range===7;
    // Let a stationary instrument go idle without repeatedly painting its face.
    const ready=m.state==='ready' && ext && !p.ripple ? JSON.stringify(p)+m.server : '';
    if(ready && ready===this.lastReady)return;
    this.lastReady=ready;
    const power=p.intensity>0;
    n.trace.style.display=power?'':'none';
    if(!power) return;
    const bright=p.intensity/80;
    const t=m.time, exposure=Math.max(.0005,dt);
    const ac=CRT.disturbance(t,exposure,p.duMont?60:50,p.ripple);
    n.trace.setAttribute('transform','translate('+ac.dx+' '+ac.dy+') scale('+ac.gain+')');
    // The human eye and the display integrate the local output. Limit modulation
    // to the trace itself. No flashing of the graticule or the instrument face.
    const levels=[0,1,2].map(channel=>{
      if(!p.ripple||!ext)return 1;
      const luminance=CRT.exposure(t,exposure,channel);
      return Math.min(1,.9+.24*(luminance**(1/2.2)-1));
    });
    n.court.style.opacity=n.hot.style.opacity=levels[0];
    n.netLine.style.opacity=n.netHot.style.opacity=levels[1];
    n.light.style.opacity=n.spot.style.opacity=levels[2];
    if(!this.beamSettings||p.focus!==this.beamSettings.focus||p.intensity!==this.beamSettings.intensity){
      this.beamSettings={focus:p.focus,intensity:p.intensity};
      n.trace.style.opacity=Math.min(1,bright*1.1);
      n.bloom.style.opacity=Math.min(1,bright*.94);
      const blur=5*Math.pow(Math.abs(p.focus-55)/55,1.4);
      n.blurSize.setAttribute('stdDeviation',blur.toFixed(2));
      n.core.setAttribute('filter',blur>.08?'url(#blurBeam)':'none');
      const width=1.55+bright*.78;
      n.geometry.setAttribute('stroke-width',width);
      for(const node of [n.hot,n.netHot]) node.setAttribute('stroke-width',width*.42);
    }
    // 6 cm horizontal span. The BNL normalised outputs feed calibrated attenuators.
    const scale=p.duMont?91:111;
    const sx=(p.xJack==='off'?0:1)*scale*(2/3+p.xgain/150);
    const sy=p.coupling===1 || !p.yJack || p.ground ? 0 : scale*.5/p.sensitivity;
    const xo=p.xp*1.25, yo=-p.yp*1.25;
    const acX=p.xJack==='ac',acY=p.coupling===0;
    const x=v=>xo+sx*v, y=v=>yo+sy*(.17-v);
    const path=(a,b)=>a.toFixed(2)+' '+b.toFixed(2);
    const wave=acX||acY||!ext ? CRT.multiplex(m,acX,acY) : null;
    const offsetX=acX?wave.x[160]-m.x:0;
    const offsetY=acY?wave.y[160]-m.y:0;
    let line,net='';
    if(ext && wave){
      line='';
      for(let j=0;j<192;j++){
        const segment=(j%64?'L':'M')+path(x(wave.x[j]),y(wave.y[j]));
        if(j>=64&&j<128)net+=segment;else line+=segment;
      }
    }else if(ext) {
      line='M'+path(x(-m.edge),y(0))+'L'+path(x(m.edge),y(0));
      net='M'+path(x(0),y(0))+'L'+path(x(0),y(m.net));
    } else {
      // Free-running horizontal sweep with flyback blanking. Approximate
      // frequency pulling by the 36 Hz source, without hard retriggering.
      const period=1/36, f=CRT.frequency(p);
      const syncSource=p.polarity===2 ? p.extSync : sy>0;
      const multiple=Math.max(1,Math.round(f*period));
      const error=f-36*multiple;
      const capture=syncSource && p.sync>0 && Math.abs(error)<p.sync*.2;
      if(capture)this.phase=p.polarity===1?.5:0;
      else this.phase=(this.phase+dt*(36-f/multiple)+1)%1;
      const rate=capture?36*multiple:f;
      const count=Math.max(1,Math.min(16,Math.ceil(rate*period*1.4)));
      line='';
      for(let j=0;j<count;j++){
        let last=-1;
        for(let i=0;i<=300;i++){
          const u=i/300,t=(Math.floor(j*Math.max(1,rate*period/count))+u)/rate;
          const frac=(t/period+this.phase)%1, s=Math.floor(3*frac);
          const val=wave.y[Math.floor(frac*192)];
          line+=(last===s?'L':'M')+path(xo+(u*2-1)*(74+p.xgain*.74),y(val));
          last=s;
        }
      }
    }
    if(this.courtPath!==line){
      n.court.setAttribute('d',line);
      n.hot.setAttribute('d',line);
      this.courtPath=line;
    }
    if(this.netPath!==net){
      n.netLine.setAttribute('d',net);
      n.netHot.setAttribute('d',net);
      this.netPath=net;
    }
    n.light.style.display=n.spot.style.display=n.tail.style.display=ext?'':'none';
    if(!ext)return;
    const px=x(m.x+offsetX),py=y(m.y+offsetY);
    n.light.setAttribute('transform','translate('+path(px,py)+')');
    n.spot.setAttribute('cx',px); n.spot.setAttribute('cy',py);
    // Short P1-like decay plus optional longer accumulated exposure to match
    // the luminous streaks in the supplied film. Never extrapolate future motion.
    const history=this.history;
    let end=path(px,py);
    for(let i=0;i<this.segments.length;i++){
      const seg=this.segments[i],s=history[history.length-i-1];
      if (!s || m.time-s.time>.55 || (p.persistence==='short'&&m.time-s.time>.165) || m.state==='ready') {
        for(let j=i;j<(this.used||0);j++)this.segments[j].removeAttribute('d');
        this.used=i;
        break;
      }
      if(i===this.segments.length-1)this.used=this.segments.length;
      const t=m.time-s.time, start=path(x(s.x+offsetX),y(s.y+offsetY));
      const glow=.93*10**(-t/(.024*2.2));
      const film=p.persistence==='long'? .77*Math.pow(1-t/.55,1.75):0;
      const twoStage=p.persistence==='dual'? .8*Math.exp(-t/.075)+.32*Math.exp(-t/.35):0;
      seg.setAttribute('opacity',Math.min(1,glow+film+twoStage));
      seg.setAttribute('stroke-width',1.45+2.6*Math.max(0,1-t/.5));
      seg.setAttribute('d','M'+start+'L'+end);
      end=start;
    }
  }
  static exposure(t,dt,channel) {
    // Periodic steady state of tau*dL/dt = drive - L. Each drive is high
    // for a third of the 36 Hz period. P1 drops one decade per 24 ms.
    const T=1/36, on=T/3, tau=.024/Math.LN10;
    const hi=-Math.expm1(-on/tau)/-Math.expm1(-T/tau);
    const lo=hi*Math.exp(-(T-on)/tau);
    function integral(time){
      const period=Math.floor(time/T), u=time-T*period;
      const charge=Math.min(on,u);
      let area=charge+(1-lo)*tau*Math.expm1(-charge/tau);
      if(u>on)area-=hi*tau*Math.expm1(-(u-on)/tau);
      return period*on+area;
    }
    const end=t-channel*on;
    return Math.max(0,3*(integral(end)-integral(end-dt))/dt);
  }
  static disturbance(t,dt,hz,enabled) {
    if(!enabled)return {dx:0,dy:0,gain:1};
    // Average line-frequency pickup and rectifier ripple over the exposure.
    // A slowly changing bias plus band-limited noise approximates tube drift.
    const hum=(f,phase)=>{
      const q=Math.PI*f*dt;
      return Math.sin(2*Math.PI*f*(t-dt/2)+phase)*(q?Math.sin(q)/q:1);
    };
    const noise=(hz,seed)=>{
      const x=t*hz,i=Math.floor(x),u=x-i;
      const sample=j=>{
        let n=Math.imul(j+seed,0x45d9f3b);
        n=Math.imul(n^(n>>>16),0x45d9f3b);
        return (n^(n>>>16))/2147483648;
      };
      return sample(i)+(sample(i+1)-sample(i))*u*u*(3-2*u);
    };
    return {
      dx:.33*hum(hz,0)+.16*noise(22,1958)+.22*noise(1.7,22),
      dy:.49*hum(hz,1)+.19*noise(24,58)+.28*noise(1.4,102),
      gain:1+.0017*hum(2*hz,.3)+.0008*noise(8,530)
    };
  }
  static multiplex(m,acX,acY) {
    // Evaluate the time-shared signal over a complete cycle. Freeze ball
    // position within this cycle. Sample the court, net and ball for 1/108 s each.
    const x=new Float64Array(192),y=new Float64Array(192);
    for(let i=0;i<64;i++){
      const sweep=-Math.cos(i*Math.PI/63);
      x[i]=sweep*m.edge;
      y[i+64]=(1+sweep)*m.net/2;
      x[i+128]=m.x; y[i+128]=m.y;
    }
    // First-order input coupling. Solve the periodic boundary condition for
    // the capacitor voltage instead of assuming it is zero on every frame.
    function highPass(input,reference) {
      const k=-Math.expm1(-2*Math.PI*3/(36*input.length));
      let c=0;
      for (const val of input)c+=(val-c)*k;
      c/=1-(1-k)**input.length;
      for(let i=0;i<input.length;i++){
        const dv=input[i]-c;
        input[i]=dv+reference;
        c+=k*dv;
      }
    }
    if(acX)highPass(x,0);
    if(acY)highPass(y,.17);
    return {x,y};
  }
  static frequency(p) {
    const hz=[10,50,200,1000,5000,25000,100000,500000];
    return p.range===7 ? 0 : hz[p.range]*(hz[p.range+1]/hz[p.range])**(p.vernier/100);
  }
};
