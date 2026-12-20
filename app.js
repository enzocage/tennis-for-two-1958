'use strict';
(() => {
  const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
  const icons={
    cup:'M7 3H17V9A5 5 0 0 1 7 9ZM7 5H3Q3 12 8 12M17 5H21Q21 12 16 12M12 14V19M8 21H16L14 19H10Z',
    bot:'M5 7H19Q21 7 21 9V18Q21 20 19 20H5Q3 20 3 18V9Q3 7 5 7ZM12 7V3M10 3H14M8 11V13M16 11V13M9 17H15M1 11V15M23 11V15',
    screen:'M4 4H20Q22 4 22 6V18Q22 20 20 20H4Q2 20 2 18V6Q2 4 4 4ZM5 12H7Q8 12 9 9T12 12T15 15T17 12H19',
    chip:'M5 5H19V19H5ZM9 9H15V15H9ZM9 2V5M15 2V5M9 19V22M15 19V22M2 9H5M2 15H5M19 9H22M19 15H22',
    book:'M12 6Q8 3 2 4V19Q8 18 12 21Q16 18 22 19V4Q16 3 12 6V21',
    speaker:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 5Q25 12 19 19',
    silent:'M3 9H7L12 5V19L7 15H3ZM16 9L22 15M16 15L22 9',
    help:'M22 12A10 10 0 1 1 2 12A10 10 0 0 1 22 12ZM9 9A3 3 0 1 1 14 11Q12 12 12 14M12 17v.2',
    expand:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',
    shrink:'M9 3V9H3M15 3V9H21M21 15H15V21M3 15H9V21',
    play:'M6 4L20 12L6 20Z',pause:'M6 4H9V20H6ZM15 4H18V20H15Z',step:'M4 5L15 12L4 19ZM19 5V19',
    reset:'M3 4V10H9M3.3 10A9 9 0 1 1 5 18',
    swap:'M3 7H21L17 3M21 17H3L7 21',close:'M5 5L19 19M19 5L5 19',
    zoom:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10ZM15 15L21 21M7 10H13M10 7V13',
    unzoom:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10ZM15 15L21 21M7 10H13',
    settings:'M3 6H13M17 6H21M3 12H7M11 12H21M3 18H14M18 18H21M17 6A2 2 0 1 1 13 6A2 2 0 1 1 17 6M11 12A2 2 0 1 1 7 12A2 2 0 1 1 11 12M18 18A2 2 0 1 1 14 18A2 2 0 1 1 18 18',
    pad:'M7 5H17C20 5 21 9 22 16Q22 22 16 16H8Q2 22 2 16C3 9 4 5 7 5ZM6 10H10M8 8V12M15 11h.2M18 9h.2'
  };
  function icon(el,name) {
    el.dataset.icon=name;
    el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[name]+'"/></svg>';
  }
  $$('[data-icon]').forEach(i=>icon(i,i.dataset.icon));
  const {t}=Locale;
  Instrument.create();
  const crt=new CRT(), m=new TennisMachine(onEvent), bot=new TennisAI();
  const points=[0,0];
  let ump=null;
  const keys=new Set(), held=new Map(), flashed=[0,0];
  const paddle=[$('#paddle0'),$('#paddle1')];
  let view='play', mode='duo', paused=false, loaded=false, muted=false, zoomed=false;
  let previous=performance.now(), readyTime=0, target=.71, round=0;
  let rate=1, keyCarry=[0,0], dirty=true, speed=53;
  let takingOver=false;
  const panel=new Panel(m,takeOver,()=>{crt.clear();dirty=true;});
  const cfg=panel.settings;
  function onEvent(name,side) {
    if(name==='reset'||name==='shift') {
      crt.clear(); bot.reset(); readyTime=m.time;
    }
    if(ump)ump.event(m,name,side);
    if(!ump&&mode==='solo'&&(name==='out'||name==='dead')){
      points[side]++;
      showScore();
    }
    if(name==='hit') {
      round++;
      target=[.7,.58,.77,.62,.75,.66][round%6];
      if(!held.has(side))flashed[side]=m.time+.11;
    }
    // Taking over the demo repositions the ball. Only the physical button
    // should be audible on that first stroke.
    if(name!=='reset'||!takingOver)Sound.play(name,side);
    dirty=true;
  }
  function status(){
    let s;
    if(paused)s='Pause';
    else if(!cfg.intensity&&view==='play')s='Oszilloskop aus';
    else if(ump?.pending)s=ump.score.winner===null?ump.last.title:'Match beendet';
    else if(ump?.waitBounce&&m.turn>=0)s='Aufprall abwarten';
    else if(mode==='auto')s='Vorführung läuft';
    else if(m.state==='net')s='Netz';
    else if(m.manualReset&&(m.state==='out'||m.state==='dead'))s='Neuer Ball · R';
    else if(m.state==='out'||m.state==='dead')s='Ball im Aus';
    else if(m.turn<0)s='Ball im Spiel';
    else {
      const who=mode==='solo'?(m.turn===1?'KI':'Du'):'Spieler '+(1+m.turn);
      s=(m.state==='ready'?'Aufschlag':'Am Zug')+' · '+who;
    }
    s=t(s);
    if($('#status').textContent!==s)$('#status').textContent=s;
    $('.status').classList.toggle('stopped',paused||(!cfg.intensity&&view==='play'));
  }
  function showScore(){
    $('#score').textContent=t('Du')+' '+points[0]+' : '+points[1]+' '+t('KI');
  }
  function officiate(active){
    if(active && mode==='auto')setMode('duo');
    allUp();
    ump=active?new MatchOfficial(new TennisScore(),call=>{
      RefereeSound.play(call.cue);
      UmpirePanel.show(ump,mode==='solo');
      $('#reset span').textContent=t(call.cue==='match'?'Revanche':'Weiter');
      $('#reset').setAttribute('aria-label',$('#reset span').textContent);
    }):null;
    document.body.classList.toggle('match',active);
    $('#tournament').setAttribute('aria-pressed',active);
    $('#tournament').title=t(active?'Turnier beenden (T)':'Turnier mit Schiedsrichter (T)');
    $('#officiating').value=active?'on':'off';
    $('#rules').disabled=active;
    $('#score').hidden=active||mode!=='solo';
    $('#shift').hidden=active;
    $('#reset').disabled=false;
    $('#reset span').textContent=t('Neuer Ball');
    $('#reset').setAttribute('aria-label',t('Neuer Ball'));
    if(active)UmpirePanel.show(ump,mode==='solo');
    else $('#refLive').textContent='';
    m.manualReset=active||mode!=='auto'&&$('#rules').value==='manual';
    m.reset(0);pause(false);
  }
  function nextServe(){
    if(!ump)return m.reset();
    if(ump.score.winner!==null)return officiate(true);
    ump.ready();
    $('#ruling').classList.remove('announcing');
    $('#reset span').textContent=t('Neuer Ball');
    $('#reset').setAttribute('aria-label',t('Neuer Ball'));
    m.reset(ump.score.server);
  }
  function setMode(next) {
    const auto=next==='auto', solo=next==='solo';
    allUp();if(solo)panel.cancelAI();bot.reset();
    points.fill(0);showScore();
    mode=next; $('#mode').value=mode;
    m.manualReset=!auto&&$('#rules').value==='manual';
    document.body.classList.toggle('solo',solo);
    $('#score').hidden=!solo;
    $('#aiLevel').hidden=!solo;
    updateModeLabels();
    $('#paddle1').setAttribute('aria-disabled',solo);
    $$('#paddle1 .interactive').forEach(el=>el.tabIndex=solo?-1:0);
    $('[data-strike="1"]').disabled=solo;
    icon($('#solo i'),solo?'pad':'bot');
    $('#solo').setAttribute('aria-pressed',solo);
    icon($('#demo i'),auto?'pad':'play');
    $('#demo').setAttribute('aria-pressed',auto);
    if(ump)officiate(!auto);
    readyTime=m.time;
    status();
  }
  function updateModeLabels(){
    const solo=mode==='solo', auto=mode==='auto';
    for(let i=0;i<2;i++){
      const label=solo&&i?t('KI-Gegner'):t('Spieler')+' '+(i+1);
      $('#player-title-'+i+' text').textContent=label.toLocaleUpperCase(Locale.code);
      paddle[i].setAttribute('aria-label',label);
      paddle[i].querySelector('.hit').setAttribute('aria-label',t('Schlag')+' · '+label);
      paddle[i].querySelector('[data-id]').setAttribute('aria-label',t('Winkel')+' · '+label);
      paddle[i].querySelector('.hit-label').textContent=t('Schlag').toLocaleUpperCase(Locale.code);
    }
    $('#solo span').textContent=t(solo?'Zu zweit':'Gegen KI');
    $('#solo').title=t(solo?'Zu zweit spielen':'Gegen die KI spielen');
    $('#solo').setAttribute('aria-label',$('#solo').title);
    $('#demo span').textContent=t(auto?'Selbst spielen':'Demo');
    $('#demo').title=t(auto?'Selbst spielen':'Vorführung starten');
    $('#demo').setAttribute('aria-label',$('#demo').title);
  }
  function takeOver(side,angle=false) {
    if(mode==='auto'){
      setMode('duo');
      takingOver=true;
      try {m.reset(side);} finally {takingOver=false;}
    }
    if(view==='play'&&paused)pause(false);
  }
  function strike(side,src,time) {
    // Resolve a crossing or bounce up to the input timestamp, even when the
    // display hasn't painted that instant yet. Never advance that time twice.
    if(held.has(side)||mode==='solo'&&side===1||$('dialog[open]')||document.hidden||view==='history')return;
    if(!paused)simulateTo(time);
    if(ump?.intercept(m,side))return;
    takeOver(side);
    held.set(side,src);paddle[side].classList.add('pressed');
    if((m.state==='out'||m.state==='dead') && side===m.turn)crt.clear();
    Sound.play('press');m.hit(side);status();
  }
  function release(side,src) {
    if(!held.has(side)|| (src!==undefined&&held.get(side)!==src))return;
    held.delete(side);paddle[side].classList.remove('pressed');Sound.play('release');
  }
  function allUp() {
    keys.clear();keyCarry=[0,0];release(0);release(1);
  }
  const unlock=()=>{Sound.unlock();if(ump)RefereeSound.unlock();};
  document.addEventListener('pointerdown',unlock,true);
  document.addEventListener('keydown',unlock,true);
  addEventListener('blur',()=>{allUp();panel.cancel();});
  function bindHit(el,side) {
    el.addEventListener('pointerdown',e=>{
      if(e.button!==0)return;
      e.preventDefault();el.setPointerCapture(e.pointerId);strike(side,e.pointerId,e.timeStamp);
    });
    for(const action of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(action,e=>release(side,e.pointerId));
    el.addEventListener('keydown',e=>{
      if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)strike(side,e.code,e.timeStamp);}
    });
    el.addEventListener('keyup',e=>release(side,e.code));
  }
  $$('.hit').forEach(el=>bindHit(el,+el.dataset.side));
  $$('[data-strike]').forEach(el=>bindHit(el,+el.dataset.strike));
  $('#shift').onclick=()=>{if(ump)return;if(mode==='auto')setMode('duo');m.shift();status();};
  $('#reset').onclick=()=>{if(mode==='auto')setMode('duo');nextServe();status();};
  $('#tournament').onclick=()=>officiate(!ump);
  $('#officiating').onchange=e=>officiate(e.target.value==='on');
  for(const id of ['#tally','#pocketScore','#ruling'])$(id).onclick=()=>dialog('#decision');
  $('#resumeMatch').onclick=()=>{$('#decision').close();if(ump?.pending)nextServe();};
  $('#demo').onclick=()=>{
    setMode(mode==='auto'?'duo':'auto');m.reset(0);pause(false);
    if(mode==='auto')computer(true);
  };
  $('#mode').onchange=e=>{setMode(e.target.value);m.reset(0);pause(false);};
  $('#solo').onclick=()=>{
    setMode(mode==='solo'?'duo':'solo');m.reset(0);pause(false);
  };
  $('#aiLevel').onclick=()=>{dialog('#prefs');$('#level').focus();};
  function loadPref(key,fallback){
    try {return localStorage.getItem('tennis58-'+key)??fallback;}catch{return fallback;}
  }
  function savePref(key,value){
    try {localStorage.setItem('tennis58-'+key,value);}catch{ /* local files may disallow storage */ }
  }
  function updateSpeed(){
    speed=Number($('#speed').value);
    $('#speedValue').textContent=speed+' °/s';
    $('#speed').setAttribute('aria-valuetext',speed+' °/s');
  }
  $('#speed').value=loadPref('speed',53);updateSpeed();
  $('#speed').oninput=()=>{updateSpeed();savePref('speed',speed);};
  $('#speedDefault').onclick=()=>{$('#speed').value=53;$('#speed').oninput();};
  function updateLevel(){
    bot.difficulty=$('#level').value;
    $('#aiLevel span').textContent=t('KI')+' · '+$('#level').selectedOptions[0].textContent;
    bot.reset();
  }
  $('#level').value=loadPref('level','normal');
  if(!$('#level').value)$('#level').value='normal';
  updateLevel();$('#level').onchange=()=>{updateLevel();savePref('level',bot.difficulty);};
  $('#grain').value=loadPref('grain',matchMedia('(prefers-reduced-motion: reduce)').matches?'still':'moving');
  document.body.dataset.grain=$('#grain').value;
  $('#grain').onchange=e=>{document.body.dataset.grain=e.target.value;savePref('grain',e.target.value);};
  $('#gravity').onchange=e=>{
    m.gravity=Number(e.target.value);
    if(mode!=='duo') {
      const start=m.gravity<1?28:40;
      m.setAngle(1,start);
      if(mode==='auto')m.setAngle(0,start);
    }
    if(!ump?.pending)nextServe();
  };
  $('#model').onchange=e=>{
    cfg.duMont=e.target.value==='du';
    panel.calibrate();
    Instrument.setView(!!cfg.duMont,zoomed);
  };
  $('#phosphor').onchange=e=>{
    const blue=e.target.value==='blue';
    document.documentElement.style.setProperty('--beam',blue?'#8cdcff':'#4fff93');
    document.documentElement.style.setProperty('--hot',blue?'#ecfaff':'#c0ffd2');
    dirty=true;
  };
  cfg.persistence=$('#persistence').value;
  $('#persistence').onchange=e=>{cfg.persistence=e.target.value;dirty=true;};
  $('#ripple').value=loadPref('ripple',matchMedia('(prefers-reduced-motion: reduce)').matches?'off':'on');
  cfg.ripple=$('#ripple').value==='on';
  $('#ripple').onchange=e=>{
    cfg.ripple=e.target.value==='on';savePref('ripple',e.target.value);dirty=true;
  };
  function laboratory() {
    if(!ump?.pending)nextServe();
    m.manualReset=!!ump||mode!=='auto'&&$('#rules').value==='manual';
    m.power=Number($('#power').value)/100;
    m.setCourt(Number($('#length').value),Number($('#netHeight').value));
  }
  $$('#trim input').forEach(el=>{
    el.oninput=()=>{el.nextElementSibling.textContent=el.value+' %';};
    el.onchange=laboratory;
  });
  $('#rules').onchange=laboratory;
  $('#defaults').onclick=()=>{
    $$('#trim input').forEach(el=>{el.value=100;el.oninput();});
    $('#rules').value='auto';laboratory();
  };
  $('#rate').onchange=e=>{rate=Number(e.target.value);};
  $('#calibrate').onclick=()=>{panel.calibrate();Sound.play('switch');$('#prefs').close();};
  function zoom() {
    panel.hide();zoomed=!zoomed;
    Instrument.setView(!!cfg.duMont,zoomed);
    const label=t(zoomed?'Gerät anzeigen':'Röhre vergrößern');
    icon($('#zoom i'),zoomed?'unzoom':'zoom');
    $('#zoom span').textContent=label;
    $('#glassBtn').setAttribute('aria-label',label);
    $('#zoom').setAttribute('aria-label',label);
    $('#zoom').setAttribute('aria-pressed',zoomed);
    dirty=true;
  }
  $('#zoom').onclick=$('#glassBtn').onclick=zoom;
  $('#glassBtn').onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();zoom();}};
  $('#glassBtn').onpointerenter=e=>{
    if(e.pointerType==='mouse')panel.show(e.target,t(zoomed?'Gerät anzeigen':'Röhre vergrößern'),'Z','',1300);
  };
  $('#glassBtn').onpointerleave=panel.hide;
  const retroButton=$('#retroSound');
  function setRetro(on){
    Sound.setRetro(on);
    retroButton.setAttribute('aria-pressed',String(on));
    retroButton.title=(on?t('Originalton'):t('Retro Sound')+' · 5 % '+t('Originalton'))+' (B)';
  }
  setRetro(loadPref('retroSound','on')==='on');
  retroButton.onclick=()=>{
    const on=retroButton.getAttribute('aria-pressed')!=='true';
    Sound.unlock();
    setRetro(on);
    savePref('retroSound',on?'on':'off');
  };
  $('#sound').onclick=()=>{
    muted=!muted;Sound.mute(muted);RefereeSound.mute(muted);
    icon($('#sound i'),muted?'silent':'speaker');
    $('#sound').title=t(muted?'Ton einschalten (M)':'Ton ausschalten (M)');
    $('#sound').setAttribute('aria-label',$('#sound').title);
  };
  $('#fullscreen').onclick=async()=>{
    try {
      if(document.fullscreenElement) await document.exitFullscreen();
      else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();
      else if(document.documentElement.webkitRequestFullscreen)document.documentElement.webkitRequestFullscreen();
      else throw new Error();
    }catch{panel.show($('#fullscreen'),'Vollbild im Browser nicht verfügbar','');}
  };
  document.addEventListener('fullscreenchange',()=>{
    const full=!!document.fullscreenElement;
    icon($('#fullscreen i'),full?'shrink':'expand');
    $('#fullscreen').title=t(full?'Vollbild verlassen (F)':'Vollbild (F)');
    $('#fullscreen').setAttribute('aria-label',$('#fullscreen').title);
  });
  function dialog(id){
    allUp();panel.cancel();panel.hide();$(id).showModal();
  }
  $('#helpBtn').onclick=()=>dialog('#help');
  $('#options').onclick=()=>dialog('#prefs');
  $$('dialog').forEach(d=>{
    d.querySelector('.close').onclick=()=>d.close();
    d.addEventListener('click',e=>{
      if(e.target!==d)return;
      const r=d.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
    });
  });
  function pause(on) {
    paused=on;
    icon($('#pause i'),paused?'play':'pause');
    $('#pause span').textContent=t(paused?'Weiter':'Pause');
    status();
  }
  $('#pause').onclick=()=>pause(!paused);
  $('#step').onclick=()=>{pause(true);advance(.01);refresh(.01);};
  function selectTab(next) {
    if(view===next)return;
    const frame=$('#history iframe');
    if(view==='history')frame.contentWindow?.postMessage('stop-audio','*');
    allUp();panel.cancel();panel.hide();view=next;
    $$('nav button').forEach(btn=>{
      if(btn.dataset.tab===view)btn.setAttribute('aria-current','page');
      else btn.removeAttribute('aria-current');
    });
    $$('.view').forEach(page=>page.hidden=page.id!==view);
    $('.toolbar').hidden=view==='history';
    $('#zoom').hidden=view!=='play';
    $('.options .divider').hidden=view!=='play';
    Sound.room(view!=='history'&&!!cfg.intensity);
    if(view==='history'&&!frame.hasAttribute('src'))frame.src=frame.dataset.src;
    if(view==='lab'&&!loaded){Circuit.mount($('#electronics'),m);Locale.mount($('#electronics'));refreshLabels();loaded=true;}
    if(view==='play'){pause(false);Instrument.cables();}
    dirty=true;refresh(0);
  }
  $$('nav button').forEach(b=>b.onclick=()=>selectTab(b.dataset.tab));
  $('#shift').setAttribute('aria-label','Aufschlag wechseln');
  $('#reset').setAttribute('aria-label',t('Neuer Ball'));
  $('#zoom').setAttribute('aria-label','Röhre vergrößern');
  const strikes={KeyS:0,ArrowDown:1};
  const turnKeys=['KeyA','KeyD','ArrowLeft','ArrowRight'];
  addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;
    if(e.code==='KeyL'){
      if(!e.repeat)toggleLanguages();
      return;
    }
    if($('dialog[open]'))return;
    if(e.code==='KeyF'&&!e.repeat)$('#fullscreen').click();
    if(e.code==='KeyM'&&!e.repeat)$('#sound').click();
    if(e.code==='KeyB'&&!e.repeat)retroButton.click();
    if(e.code==='KeyH'&&!e.repeat)$('#helpBtn').click();
    if(view==='history')return;
    if(e.code==='KeyT'&&!e.repeat)$('#tournament').click();
    if(turnKeys.includes(e.code)){
      e.preventDefault();
      if(mode==='solo'&&e.code.startsWith('Arrow'))return;
      if(!keys.has(e.code)){
        const n=turnKeys.indexOf(e.code);
        panel.nudge(n<2?0:1,n%2===0?-1:1);
        keys.add(e.code);dirty=true;
      }
    }
    if(e.code in strikes){e.preventDefault();if(!e.repeat)strike(strikes[e.code],e.code,e.timeStamp);}
    if(e.repeat)return;
    if(e.code==='KeyR')$('#reset').click();
    if(e.code==='KeyZ'&&view==='play')zoom();
    if(e.code==='Escape'&&zoomed&&view==='play')zoom();
    if(e.code==='Space'&&view==='lab'&&!e.target.closest('button,[role="button"],input,select')){
      e.preventDefault();pause(!paused);
    }
  });
  addEventListener('keyup',e=>{
    keys.delete(e.code);release(0,e.code);release(1,e.code);
  });
  document.addEventListener('visibilitychange',()=>{
    previous=performance.now();allUp();panel.cancel();Sound.mute(document.hidden||muted);RefereeSound.mute(document.hidden||muted);
  });
  function keyboard(dt){
    for(let i=0;i<2;i++) {
      const dir=Number(keys.has(turnKeys[i*2+1]))-Number(keys.has(turnKeys[i*2]));
      if(!dir){keyCarry[i]=0;continue;}
      keyCarry[i]+=dir*dt*speed;
      const change=Math.trunc(keyCarry[i]);
      if(change){panel.nudge(i,change);keyCarry[i]-=change;dirty=true;}
    }
  }
  function computer(immediate=false) {
    const side=m.turn;
    if(side<0||mode!=='auto')return;
    const serve=m.state==='ready';
    if(serve&&!immediate&&m.time-readyTime<.92)return;
    if(!serve&&(m.state!=='play'||Math.abs(m.x)<target*m.edge))return;
    if(mode==='auto') {
      // Chosen return settings; every shot goes through the same capacitor banks.
      const earth=[43,37,42,38,44,40];
      const lunar=[30,25,27,29,25,28];
      m.setAngle(1-side,(m.gravity<1?lunar:earth)[(round+1)%6]);
    }
    m.hit(side);
  }
  function advance(dt) {
    // Limit host-side intervals so automatic play and X-Y samples remain
    // independent of the monitor refresh rate. Physics runs at 2 kHz internally.
    while(dt>1e-8) {
      const t=Math.min(dt,1/120), prev=m.turn;
      if(ump?.pending)break;
      m.step(t);
      if(ump?.pending)break;
      ump?.sample(m);
      if(prev<0&&m.turn>=0&&m.state==='play')Sound.play('cross',m.turn);
      if(mode==='solo'){
        if(!ump?.waitBounce)bot.step(m,t);
      }else computer();
      crt.sample(m);
      dt-=t;
    }
  }
  function refresh(dt) {
    if(ump&&$('#reset').disabled===ump.pending)$('#reset').disabled=!ump.pending;
    status();
    if(view==='lab'){
      Circuit.update(m,dt);
      $('#clock').textContent=m.time.toFixed(2).replace('.',',')+' s';
    } else if(view==='play'){
      panel.refreshAngles();
      for(let i=0;i<2;i++)paddle[i].classList.toggle('pressed',held.has(i)||flashed[i]>m.time);
      if(dirty||dt>0)crt.draw(m,cfg,dt);
    }
    dirty=false;
  }
  let unpainted=0;
  function simulateTo(now) {
    if(!Number.isFinite(now)||now<=previous)return;
    if(now>performance.now()+1000)now=performance.now();
    const dt=Math.max(0,Math.min(.1,(now-previous)/1000));
    previous=now;
    if(keys.size)keyboard(dt);
    if(paused)return;
    if(ump?.tick(dt))nextServe();
    unpainted+=dt*rate;
    advance(dt*rate);
  }
  function frame(now) {
    if(!document.hidden&&view!=='history'&&!document.querySelector('dialog[open]')){
      simulateTo(now);
      refresh(unpainted);
      unpainted=0;
    }else previous=now;
    requestAnimationFrame(frame);
  }
  const reader=$('#history iframe');
  let originalEdition=false;
  function synchronizeReader(){
    if(reader.hasAttribute('src'))reader.contentWindow?.postMessage({
      tennisLanguage:Locale.code,originalEdition
    },'*');
  }
  addEventListener('message',e=>{
    if(e.source!==reader.contentWindow)return;
    if(e.data==='tennis-reader-ready')synchronizeReader();
    if(e.data==='tennis-language-menu'&&view==='history')toggleLanguages();
    if(e.data?.editionFor===Locale.code)originalEdition=e.data.originalEdition===true;
  });
  function refreshLabels(){
    if(loaded)Circuit.translate();
    panel.translate();
    updateModeLabels();
    showScore();
    $('#aiLevel span').textContent=t('KI')+' · '+$('#level').selectedOptions[0].textContent;
    $('#pause span').textContent=t(paused?'Weiter':'Pause');
    $('#tournament').title=t(ump?'Turnier beenden (T)':'Turnier mit Schiedsrichter (T)');
    $('#reset span').textContent=t(ump?.pending?(ump.score.winner===null?'Weiter':'Revanche'):'Neuer Ball');
    $('#reset').setAttribute('aria-label',$('#reset span').textContent);
    $('#zoom span').textContent=t(zoomed?'Gerät anzeigen':'Röhre vergrößern');
    for(const id of ['#zoom','#glassBtn'])$(id).setAttribute('aria-label',$('#zoom span').textContent);
    $('#sound').title=t(muted?'Ton einschalten (M)':'Ton ausschalten (M)');
    $('#fullscreen').title=t(document.fullscreenElement?'Vollbild verlassen (F)':'Vollbild (F)');
    for(const id of ['#sound','#fullscreen'])$(id).setAttribute('aria-label',$(id).title);
    setRetro(retroButton.getAttribute('aria-pressed')==='true');
    if(ump)UmpirePanel.show(ump,mode==='solo');
    status();
  }
  const languageButton=$('#language'),languageDialog=$('#languages');
  function toggleLanguages(){
    if(languageDialog.open)return languageDialog.close();
    if($('dialog[open]'))return;
    dialog('#languages');
    languageButton.setAttribute('aria-expanded','true');
    const active=$('#languageList [aria-pressed=true]');
    active.focus({preventScroll:true});
    active.scrollIntoView({block:'nearest'});
  }
  languageButton.onclick=toggleLanguages;
  languageDialog.onclose=()=>{
    if(!languageDialog.open)languageButton.setAttribute('aria-expanded','false');
  };
  Locale.init(()=>{
    originalEdition=false;
    synchronizeReader();
    refreshLabels();
  });
  refreshLabels();
  // Start with a live demonstration. Either controller takes over immediately.
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setMode('auto');m.setAngle(0,43);computer(true);advance(.67);
  }else setMode('duo');
  refresh(0);
  requestAnimationFrame(frame);
})();
