/* Hand-drawn metalwork. Coordinates follow the rectified HM 207 face in main2.jpeg.
   The 207's documented scale and connections take precedence over retouched lettering. */
'use strict';
window.Instrument = (() => {
  const $ = (s) => document.querySelector(s);
  const draw = (n, fn) => Array.from({length:n}, (_, i) => fn(i)).join('');
  const xy = (a, r) => [Math.sin(a * Math.PI / 180) * r, -Math.cos(a * Math.PI / 180) * r];
  const circ = (x,y,r,f,more='') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${more}/>`;
  const rect = (x,y,w,h,r,f,more='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${more}/>`;
  const ink = (x,y,text,size=10,spacing=.5,weight=750) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" letter-spacing="${spacing}">${text}</text>`;
  const stroke = (d,w=1.5,c='#222624',more='') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" ${more}/>`;
  const stops = colors => colors.split(' ').map((s,i,a)=>{
    const [hex,p] = s.split('/');
    return `<stop offset="${p ?? i/(a.length-1)}" stop-color="#${hex.slice(0,6)}" stop-opacity="${hex.slice(6)||1}"/>`;
  }).join('');
  const lg = (id,colors,x=0,y=1) => `<linearGradient id="${id}" x2="${x}" y2="${y}">${stops(colors)}</linearGradient>`;
  const rg = (id,colors,cx=.5,cy=.5,r=.5) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops(colors)}</radialGradient>`;
  const g = name=>'url(#'+name+')';
  const shadow = (x,y,r,s=1.36) => `<ellipse cx="${x+r*.23}" cy="${y+r*.4}" rx="${r*s}" ry="${r*s*1.13}" fill="url(#drop)"/>`;
  const defs = () => `<defs>
    ${lg('housing','404348 959796/0.006 d7d8d1/0.017 737677/0.032 515456/0.14 45474a/0.89 666b6d/0.976 3d4043/0.993 15171b')}
    ${lg('body','91948f fdfcf4/0.017 c1c3bd/0.055 93989a/0.16 8b9090/0.8 6e7373/0.96 343639/0.992 212427',1,0)}
    ${lg('edge','ffffff f5f6ef/0.22 949891/0.5 404445/0.93 323637',.53,1)}
    ${lg('edge2','242827 757974/0.42 c8c9bc/0.9 fffef2',.54,1)}
    ${lg('panel','fff2cd f0dfbd/0.36 e9d4ad/0.8 ceb88f',.65,1)}
    ${lg('pface','62938c 3c7875/0.24 2c6967/0.62 225652/0.9 1d433f',.94,.39)}
    ${lg('pedge','2d2e2c b0b2ad/.012 696c69/.034 888a84/.65 60625f/.97 989b93/.99 282a2b',1,0)}
    ${lg('bezel','66877e 315b53/0.48 163e39/0.95 243933',.37,1)}
    ${lg('bore','0f1010 1a1e1e/0.4 636863/0.78 8e918c',.4,1)}
    ${lg('metal','4c4a43 fefef2/0.12 bdbbb0/0.24 77766d/0.43 403f39/0.48 b6b5ac/0.58 fffff5/0.75 5d5c56/0.89 262823',.93,.48)}
    ${lg('brass','585447 fffddf/0.16 e5e2c4/0.32 958b6d/0.6 625f52/0.79 b8b7a5',.5,1)}
    ${lg('kedge','b9bcb7 707370/0.25 292b2c/0.68 101213',.44,1)}
    ${lg('kface','757873 545654/0.39 393c3a',.51,.94)}
    ${lg('pknob','424441 282a29/.49 131515',.4,.95)}
    ${lg('black','090a0b 4a4b49/.18 1f2121/.38 0c0d0e/.78 232421/.93 080908',1,0)}
    ${lg('blue','1c277d 5766dc/.17 364dc7/.48 182673/.9 0b1959',1,0)}
    ${lg('redrim','ff8164 ed3521/.23 b61e10/.61 67100c/.96 841b12',.22,.96)}
    ${rg('red','ff6250 f13422/0.51 d01c10/0.85 a3110b',.41,.26,.74)}
    ${rg('drop','000000.91 060505.67/.49 070707.25/.69 0808080')}
    ${rg('lamp','ffffed fff189/.32 ffbd24/.64 f78404/.83 b95306')}
    ${rg('amber','ffdd55.92 f69f19.35/.42 ff8c000')}
    ${rg('glass','234339 172e27/.72 0d1e1b/.9 050d0c')}
    ${lg('glint','effff7.32 d1fff0.06/.46 a0d7d20',.36,.91)}
    ${rg('rimLight','e3fff600 e3fff600/.72 b9fff3.06/.94 b9fff30')}
    <filter id="etch"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
    <pattern id="metalGrain" width="157" height="157" patternUnits="userSpaceOnUse"><path d="M0 0H157V157H0Z" filter="url(#etch)" opacity=".53"/></pattern>
    ${rg('varnish','a48a590 a68d610/.73 795926.075/.96 6e502f.19',.5,.5,.61)}
    <pattern id="brushed" width="49" height="19" patternUnits="userSpaceOnUse">${draw(17,i=>stroke('M0 '+i*1.12+'h49',.58,i%3?'#fff':'#212324',`opacity="${.013+(i*3%7)*.008}"`))}</pattern>
    <clipPath id="window"><circle cx="204" cy="228" r="127"/></clipPath>
    <clipPath id="screenGrid"><rect x="-110" y="-75" width="220" height="150" rx="20"/></clipPath>
    <filter id="halo" x="-148" y="-148" width="296" height="296" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="3.1"/></filter>
    <filter id="blurBeam" x="-160" y="-160" width="320" height="320" filterUnits="userSpaceOnUse"><feGaussianBlur id="blurSize" stdDeviation="0"/></filter>
    <radialGradient id="luminous"><stop stop-color="var(--beam)" stop-opacity=".85"/><stop offset=".23" stop-color="var(--beam)" stop-opacity=".35"/><stop offset="1" stop-color="var(--beam)" stop-opacity="0"/></radialGradient>
    <g id="bolt">
      ${circ(1,1,11.8,'#393b38')}${circ(0,0,11.4,g('edge2'))}${circ(0,0,10.3,g('brass'))}${circ(-.5,-.5,9.3,g('metal'),'opacity=".38"')}
    </g>
    <g id="jack">
      ${shadow(0,0,20)}${circ(0,1.3,21,g('edge'))}${circ(0,0,20,g('black'))}${circ(0,0,18,'#0c0d0d','stroke="#21221f" stroke-width="2"')}
      ${circ(0,0,14,g('bore'))}${circ(0,0,12.7,'#090a09')}${circ(0,0,9,g('metal'))}${circ(0,0,7,'#030504')}
      ${stroke('M-16 -5A16 16 0 0 1 4 -16',1,'#a2a19a')}
    </g>
  </defs>`;
  // Repeatable fine scratches in the paint, concentrated along folded edges.
  function wear(x,y,w,h,seed) {
    let k=seed;
    const rnd=()=>((k=(1664525*k+1013904223)>>>0)/4294967296);
    let fine='',chip='',glint='';
    for(let i=0;i<Math.round(w*h/375);i++){
      const onEdge=rnd()<.46;
      let a=7+rnd()*(w-14),b=7+rnd()*(h-14);
      if(onEdge){
        const depth=2+Math.pow(rnd(),2)*12;
        if(rnd()<.5)a=rnd()<.5?depth:w-depth;
        else b=rnd()<.5?depth:h-depth;
      }
      const len=rnd()**5*(onEdge?4:10)+.24;
      const angle=rnd()*Math.PI;
      const d='M'+(x+a).toFixed(1)+' '+(y+b).toFixed(1)+'l'+(len*Math.cos(angle)).toFixed(1)+' '+(len*Math.sin(angle)).toFixed(1);
      if (i%4===0)glint+=d;
      else if(onEdge&&i%3===0)chip+=d;
      else fine+=d;
    }
    return '<g pointer-events="none" stroke-linecap="round">'+rect(x,y,w,h,Math.min(w,h)*.044,g('varnish'))+
      stroke(glint,.72,'#fffef1','opacity=".43"')+stroke(fine,.55,'#463518','opacity=".19"')+
      stroke(chip,1,'#463721','opacity=".28"')+'</g>';
  }
  function screw(x,y,a,s=1,socket=false) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      ${shadow(0,0,10)}<use href="#bolt"/>${socket?
        circ(0,0,6.8,g('edge2'))+'<path d="M-5 0L-2.5 -4.4H2.5L5 0 2.5 4.4H-2.5Z" fill="#272824"/>':
        `<g transform="rotate(${a})">${rect(-9,-.6,18,3,.8,'#fffbea')}${rect(-9.7,-1.7,19.4,3.2,.7,'#21221f')}${stroke('M-9 .7H9',.7,'#55544c')}</g>`}
    </g>`;
  }
  function rotary(id,x,y,r,big=false,wing=false) {
    // Moulded ridges are lit in world space. Only the index and grip rotate.
    let count=big?52:(wing?17:16), tick=360/count;
    let ridges=draw(count,i=>{
      const a=i*tick, l=(Math.cos((a+38)*Math.PI/180)+1)/2;
      const col=(val)=>`rgb(${val+1},${val+3},${val+2})`;
      const p=big?18:32, q=big?53:104, b=tick*.31*Math.PI/180;
      return `<g transform="rotate(${a})">
        ${rect(-b*46,-48.9,b*92,big?7:10,.95,col(p+q*l))}
        ${rect(-b*44,-48,b*25,big?5:7,.6,col(p+q*l+21))}
        ${rect(-b*38,-49,b*79,1.2,.6,col(p+q*l+19))}
      </g>`;
    });
    let fin=wing?`<path d="M-10 -39L-5 -57Q-4 -61 0 -61Q4 -61 5 -57L10 -39" fill="url(#kedge)" stroke="#262725"/>
      ${stroke('M-5 -45L-2 -57',2,'#dcded6')}`:'';
    return `<g transform="translate(${x} ${y}) scale(${r/50})">
      ${shadow(2,2,51,1.46)}${circ(2,5,50,'#131515')}
      ${circ(0,0,49,g('kedge'))}${circ(0,0,47,big?'#101212':'#333535')}${ridges}
      ${circ(0,0,42,g('kedge'))}${circ(0,0,40,big?g('pknob'):g('kface'))}
      ${circ(0,0,big?35:32,g('bore'))}${circ(0,0,big?34:30,big?g('pknob'):g('kface'))}
      ${circ(0,0,big?33:29,g('metalGrain'),'opacity=".26"')}
      ${big?stroke('M-30 -21A37 37 0 0 1 24 -28',.65,'#8e928d'):circ(0,0,27,'none','stroke="#c1c4bf" stroke-opacity=".22" stroke-width=".8"')}
      <g id="needle-${id}">${fin}
        ${stroke(wing?'M0 -55V-33':big?'M0 -40V-13':'M0 -42V-31',big?4:4.7,'#151616','stroke-linecap="round"')}
        ${stroke(wing?'M0 -56V-34':big?'M0 -41V-14':'M0 -43V-32',big?3.5:4,'#fff6dc','stroke-linecap="round"')}
      </g>
      ${id.startsWith("angle")?"":circ(0,0,big?64:58,'transparent',`class="rotary interactive" data-id="${id}"`)}
    </g>`;
  }
  function slide(id,x,y) {
    return `<g transform="translate(${x} ${y})">${rect(-8,-27,16,54,1,g('edge2'))}${rect(-7,-26,14,52,1,'#10100f')}
      ${rect(-4,-24,8,48,1,g('black'))}
      <g id="needle-${id}">${rect(-5,-6,16,18,1,'#252620','opacity=".6"')}${rect(-7,-8,15,16,.8,g('black'))}
        ${draw(5,i=>stroke('M-6 '+(i*3-6)+'h13',1.2,'#55544d'))}</g>
      ${rect(-17,-31,34,62,1,'transparent',`class="interactive slider" data-id="${id}"`)}
    </g>`;
  }
  function tube() {
    return `<g id="tube">
      ${rect(51,74,311,316,41,'#282b29','opacity=".53"')}${rect(47,69,312,315,41,g('edge'))}
      ${rect(49,71,308,311,40,g('bezel'))}${rect(49,71,308,311,40,g('metalGrain'))}
      ${circ(208,236,145,'#161c1a','opacity=".31"')}${circ(207,233,145,'#252925')}
      ${circ(204,228,145,g('edge'))}${circ(204,228,143,g('bezel'))}${circ(204,228,141,g('metalGrain'))}
      ${circ(204,228,137,g('edge2'))}${circ(204,228,135,g('bore'))}${circ(204,228,128,'#0c100f')}
      ${[[-1,-1],[1,-1],[-1,1],[1,1]].map(([x,y])=>screw(204+x*118,228+y*119,0,1.02,true)).join('')}
      <g id="glassSurface"><g clip-path="url(#window)">
        ${circ(204,228,127,g('glass'))}${circ(204,228,127,g('metalGrain'),'opacity=".29"')}
        <g transform="translate(204 228)">
          <g id="dGrid" stroke="#071310" stroke-opacity=".53" fill="none">
            ${draw(51,i=>stroke('M-128 '+((i-25)*5)+'h256 M'+((i-25)*5)+' -128v256',i%5?.4:.85,'#020a07'))}
          </g>
          <g id="graticule" stroke="#ca7056" stroke-width=".85" stroke-opacity=".47" fill="none">
            <g clip-path="url(#screenGrid)">
              ${draw(5,i=>`<path d="M-114 ${(i-2)*37}h228"/>`)}
              ${draw(5,i=>`<path d="M${(i-2)*37} -79v158"/>`)}
            </g>
            <path d="M-89 -74Q-131 0 -89 74M89 -74Q131 0 89 74M0 -94V94M-6 -93H6M-6 93H6"/>
            ${draw(29,i=>`<path d="M${(i-14)*7.4} -2.4v4.8"/>`)}
            ${draw(25,i=>`<path d="M${i%5===2?-6:-2.3} ${(i-12)*7.4}h${i%5===2?12:4.6}"/>`)}
          </g>
          <g id="trace">
            <defs><g id="geometry"><path id="court" fill="none"/><path id="netLine" fill="none"/><g id="tail"></g><circle id="spot" r="3.55"/></g></defs>
            <use href="#geometry" id="bloom" filter="url(#halo)"/>
            <g id="core" filter="url(#blurBeam)">
              <use href="#geometry"/><path id="hot" fill="none"/><path id="netHot" fill="none"/>
              <g id="light"><circle r="23" fill="url(#luminous)"/><circle r="4.3" fill="var(--beam)"/><circle r="2.9" fill="#effff0"/></g>
            </g>
          </g>
        </g>
        ${circ(204,228,126,g('rimLight'))}
        <path d="M97 212Q100 135 183 114Q228 104 270 129Q155 139 97 212Z" fill="url(#glint)" opacity=".65"/>
        <path d="M114 167Q144 117 214 115" stroke="#d3fff2" opacity=".14" fill="none" stroke-width="2.8"/>
        <path d="M228 342Q305 324 317 259Q294 314 228 342Z" fill="#cfffe4" opacity=".07"/>
      </g>
      ${circ(204,228,129,'transparent','id="glassBtn" class="interactive" tabindex="0" role="button" aria-label="Röhre vergrößern"')}
    </g></g>`;
  }
  function jack(id,x,y,body='') {
    return `<g transform="translate(${x} ${y})">${body||'<use href="#jack"/>'}
      ${circ(0,0,26,'transparent',`class="interactive plug" data-id="${id}"`)}</g>`;
  }
  function lead(id,x,y) {
    const blue=id==='horizontal', end=blue?540:525, sp=blue?14:25;
    const d=`M${x+(blue?21:34)} ${y+(blue?31:17)}C${x+60} 745 ${end-40} 780 ${end} 771Q${end+19} 768 ${end+18} ${blue?753:760}`;
    const cord= `<g stroke-linecap="round">
      ${stroke(d,sp+2,'#121416','transform="translate(2 5)" opacity=".37"')}
      ${stroke(d,sp,blue?'#141c67':'#989790')}
      ${stroke(d,sp*.85,blue?'#253699':'#d6d4cc','transform="translate(0 -1)"')}
      ${stroke(d,sp*.64,blue?'#3851ca':'#f1efe6','transform="translate(0 -2)"')}
      ${stroke(d,sp*.18,blue?'#8294fe':'#fffef9','transform="translate(0 -3)" opacity=".84"')}
    </g>`;
    return `<g id="${id}" pointer-events="none">
      <g transform="translate(${x} ${y}) rotate(${blue?-34:-64})">
        ${shadow(0,8,24)}${circ(0,0,blue?20:27,g('metal'))}
        ${rect(-21,-3,42,25,9,g(blue?'blue':'black'))}
        ${draw(blue?12:5,i=>blue?stroke('M'+(i*3-16)+' -2v18',1,'#eee','opacity=".19"'):rect(-20,i*5,40-i,3,1,g('black')))}
        ${circ(0,20,19,g(blue?'blue':'black'))}${rect(-15,20,30,19,7,g(blue?'blue':'black'))}
        ${circ(0,36,14,blue?'#1e2d91':'#171714')}
      </g>
      ${cord}
    </g>`;
  }
  function front() {
    const scales=['30','20','10','5','3','2','1','0,5','0,3','0,2','0,1','0,05'];
    return `${defs()}<g id="hmBody">
      ${rect(250,0,96,23,6,g('metal'))}${rect(264,4,68,16,4,g('bore'))}
      ${[112,484].map(x=>rect(x-34,734,68,49,11,g('black'))).join('')}
      ${rect(3,13,594,747,43,'#16191b')}${rect(4,11,592,745,42,g('housing'))}
      ${rect(6,13,588,741,41,g('body'),'opacity=".8"')}${rect(10,17,580,732,38,g('edge'))}
      ${rect(13,20,574,728,36,g('edge2'))}${rect(16,23,568,723,33,g('bore'))}
      ${rect(19,26,562,717,30,g('panel'))}${rect(19,26,562,717,30,g('metalGrain'))}
      ${wear(19,26,562,717,1958)}
      ${stroke('M20 230V58Q20 27 50 27H555',2.4,'#fffff8','opacity=".8"')}
      ${ink(204,58,'OSCILLOSCOPE HM 207',14.3,1.35,900)}
      ${ink(477,61,'HAMEG',25,2.4,950)}
      ${screw(43,49,64)}${screw(556,49,-18)}${screw(43,719,-54)}${screw(556,719,71)}
      ${tube()}
      ${rect(381,78,184,306,16,'none','stroke="#282b2a" stroke-width="1.9"')}
      ${stroke('M415 139V126H470M415 330V340H465M470 314Q492 294 517 314M494 305V311')}
      ${ink(439,120,'OFF')}${ink(493,182,'INTENS.',11,1)}${ink(493,216,'FOCUS',11,1)}
      ${circ(415,159,11,g('edge2'))}${circ(415,159,10,'#452e16')}${circ(415,159,8.7,'#673511')}
      <g id="powerLamp">${circ(415,159,25,g('amber'))}${circ(415,159,8.7,g('lamp'))}${circ(413,156,2.9,'#fffae8')}</g>
      ${stroke('M409 184q3 -6 7 0t7 0',1.8)}${rotary('intensity',493,127,35)}
      ${rotary('focus',493,250,25)}${rotary('sync',493,341,25)}
      ${ink(415,266,'SYNC.',10)}${ink(399,285,'+',13)}${ink(399,301,'−',13)}${ink(435,292,'int.',10)}${ink(438,319,'ext.',10)}
      ${slide('polarity',415,299)}
      ${stroke('M35 704V427Q35 409 53 409H547Q565 409 565 427V704Q538 701 538 730H62Q62 701 35 704Z',1.85)}
      ${rotary('yp',84,448,23.5)}${rotary('xp',191,448,23.5)}
      ${stroke('M135 430V466M130 435L135 430L140 435M130 461L135 466L140 461M226 433h34M231 428l-5 5 5 5M255 428l5 5 -5 5',2.1)}
      ${ink(122,503,'VERT. AMPL.',10.6,1)}${ink(122,623,'V/cm',9.4,.15)}
      <g transform="translate(122 570)">
        ${draw(12,i=>{let a=-147+i*294/11,[x,y]=xy(a,56);return stroke('M'+xy(a,40)+'L'+xy(a,44),1.6)+ink(x,y+3.3,scales[i],10.6,.1)})}
      </g>
      ${rotary('sensitivity',122,570,33,false,true)}
      ${ink(310,456,'HOR. FREQ.',11,1)}
      <g transform="translate(310 547)">
        ${draw(8,i=>{let a=i*45+180;return stroke('M'+xy(a-11,71)+'A71 71 0 0 1 '+xy(a+11,71)+' M'+xy(a,71)+'L'+xy(a,64),1.7)})}
        ${draw(8,i=>{let a=i*45+157.5,[x,y]=xy(a,71);return ink(x,y+4,['10','50','200','1K','5K','25K','100K','500K'][i],11.2,.15)})}
      </g>
      ${rotary('range',310,547,46,false,true)}
      ${stroke('M359 596l10 10h10M391 618v26M394 547h32M428 467V458',1.5)}
      ${ink(393,609,'EXT.',10.4)}
      ${ink(421,428,'X-Ampl.',10,.18)}${circ(421,449,13.3,g('edge2'))}${circ(421,449,12.5,'#121413')}${circ(421,449,9,'#333635')}
      <g id="needle-xgain">${stroke('M-8 0H8',3.3,'#111')}${stroke('M-7 1.6H7',1,'#86877f')}</g>
      ${circ(421,449,18,'transparent','class="rotary interactive" data-id="xgain"')}
      ${ink(495,456,'VERNIER',11,1)}
      ${stroke('M439 492l7 7Q462 481 483 480v-9M532 492l-7 7Q509 481 490 480v-9',1.7)}
      ${rotary('vernier',487,547,46,false,true)}
      ${ink(78,663,'AC')}${ink(78,681,'GD')}${ink(78,698,'DC')}${slide('coupling',100,677)}
      ${stroke('M123 651V682H159M117 682h14M304 702v6h-9l-4 8M304 708h10l-4 8M304 708l-4 8')}
      ${ink(195,642,'VERT. INP.',10.6,.8)}${ink(255,684,'1MΩ',10)}
      ${ink(407,655,'HOR. INPUT',10.6,.6)}${ink(520,655,'SYNC. EXT.',10,.65)}
      ${ink(375,716,'DC',10.5)}${ink(445,716,'AC',10.5)}
      ${jack('yJack',195,683,circ(0,0,33,g('metal'))+circ(0,0,30,g('bore'))+circ(0,0,25,g('metal'))+circ(0,0,19,'#131413')+circ(0,0,12,g('brass'))+circ(0,0,4,'#151616'))}
      ${jack('ground',304,683)}${jack('dc',375,683)}${jack('ac',445,683)}${jack('extSync',515,683)}
      ${lead('vertical',195,683)}<g id="xLead">${lead('horizontal',375,683)}</g></g>`;
  }
  // The archival picture is cropped below the big bezel. Only show the
  // four controls identifiable in that crop. Both faces use one X-Y trace.
  const duKnobs={xp:[387,111],yp:[21,111],intensity:[21,344],focus:[387,344]};
  function duMont(){
    return `<g id="dPanel">
      <defs>${lg('duEnamel','687068 525c55/0.55 434a44',.46,.86)}
      ${lg('bakelite','57584c 242820/.35 11150f/.65 030504',.4,1)}</defs>
      ${rect(-24,29,456,384,7,g('edge'))}${rect(-21,32,450,378,5,g('duEnamel'))}
      ${rect(-21,32,450,378,5,g('metalGrain'))}
      ${rect(-15,38,438,366,3,'none','stroke="#dcd6ba" stroke-width="1.1" opacity=".77"')}
      ${ink(41,54,'TYPE  304-A',9,1)}${ink(204,55,'CATHODE-RAY OSCILLOGRAPH',12,1.3)}
      ${ink(204,65,'ALLEN B. DU MONT LABORATORIES, INC.',6.2,1.2)}
      ${ink(378,52,'110–120 VOLTS',6)}${ink(378,61,'50–60 CYCLES',6)}
      ${circ(207,233,162,'#262924')}${circ(204,228,161,g('edge'))}${circ(204,228,159,g('bakelite'))}
      ${circ(204,228,150,'#111410')}${circ(204,228,143,g('edge2'))}${circ(204,228,141,g('bore'))}
      ${circ(204,228,137,'#0e100e')}${circ(204,228,129,'#020403')}
      ${[[95,120],[313,120],[95,336],[313,336]].map(([x,y],i)=>screw(x,y,44*i-32,.77)).join('')}
      ${screw(0,218,36,.87)}${screw(408,218,-32,.87)}
      ${ink(21,149,'Y POSITION',8)}${ink(387,149,'X POSITION',8)}
      ${ink(21,305,'INTENSITY',8)}${ink(387,305,'FOCUS',8)}
      ${ink(4,77,'DOWN',6)}${ink(38,77,'UP',6)}${ink(370,77,'LEFT',6)}${ink(404,77,'RIGHT',6)}
      ${Object.values(duKnobs).map(([x,y])=>`<g transform="translate(${x} ${y})">
        ${stroke('M-27 -12 Q0 -42 27 -12',.9,'#dbd6bc')}${shadow(0,0,22)}
        ${circ(0,0,20,g('bakelite'))}${circ(0,0,18,'#0d0f0b')}${circ(-1,-1,16,g('bakelite'))}
      </g>`).join('')}
    </g>`;
  }
  const knobs={};
  function setView(du,zoom) {
    const board=$('#bench'),scope=$('#scope');
    board.classList.toggle('du',du);
    board.classList.toggle('zoom',zoom);
    scope.setAttribute('viewBox',zoom?'59 83 290 290':du?'-24 29 456 384':'0 0 600 790');
    scope.setAttribute('aria-label',Locale.t(du?'DuMont 304-A, oberes Bedienfeld':'Oszilloskop Hameg HM 207'));
    for (const [id,[x,y]] of Object.entries(duKnobs)){
      const {group,original,needle,control}=knobs[id];
      group.setAttribute('transform',du?'translate('+x+' '+y+') scale(.47)':original);
      for (const node of group.children) if(node!==control&&node!==needle)node.style.display=du?'none':'';
      for (const node of needle.children)node.style.display=node.classList.contains('wing')===du?'':'none';
    }
    for(const ctrl of scope.querySelectorAll('[data-id]'))ctrl.tabIndex=zoom?-1:0;
    cables();
  }
  function paddle(side) {
    return `
      <g transform="translate(180 0)">
        ${rect(-12,-34,24,44,4,g('black'))}
        ${draw(5,i=>rect(-13,-31+i*5,26,3.8,1,g('black')))}
        ${rect(-18,-5,36,12,2,g('metal'))}
      </g>
      ${rect(2,7,356,215,12,'#151613')}${rect(3,6,354,214,11,g('pedge'))}
      ${rect(2,1,356,207,11,g('edge'))}${rect(4,3,352,202,9,g('pface'))}
      ${rect(4,3,352,202,9,g('metalGrain'))}${rect(4,3,352,202,9,g('brushed'))}
      ${wear(4,3,352,202,37+side)}
      ${stroke('M7 199V13Q7 6 14 6H348',1.3,'#fffff7','opacity=".57"')}
      ${screw(21,21,side?88:12,.69)}${screw(339,21,-40,.69)}
      ${screw(21,186,side?-13:77,.69)}${screw(339,186,side?-22:37,.69)}
      <g id="player-title-${side}">${ink(180,32,'SPIELER '+(side+1),16,2.3,850)}</g>
      ${rect(10,9,340,190,7,'none','stroke="#f4dcab" stroke-width="1.3" opacity=".8"')}
      ${stroke('M40 23H105M40 28H93M255 23H320M267 28H320',1.8,'#efd59c')}
      ${stroke('M182 52V185',1,'#eddbb5','opacity=".65"')}
      ${stroke('M54 154Q35 123 46 94 M150 154Q169 123 158 94',1.3,'#f3d996')}
      ${stroke('M46 162h14 M144 162h14 M151 155v14',3,'#f6e5bb')}
      <g transform="translate(102 115)">
        ${draw(31,i=>{let a=i*8-120;return stroke('M'+xy(a,54)+'L'+xy(a,i%5?59:64),i%5?1.35:2.4,'#fff2d6')})}
        ${draw(3,i=>{let a=i*120-120,[x,y]=xy(a,75);return ink(x,y+5,['0','45','90'][i],12,.3)})}
      </g>
      ${rotary('angle'+side,102,115,49,true)}
      <g transform="translate(262 115)">
        ${shadow(0,0,42)}${circ(1,2,43,'#373934')}${circ(0,0,43,g('edge'))}${circ(0,0,41,g('metal'))}
        ${circ(0,0,38.2,g('bore'))}${circ(0,0,36.4,'#242521')}${circ(0,0,34,'#0f1010')}
        <g class="cap">
          ${circ(0,0,32.2,'#641007')}${circ(0,-3,32,g('redrim'))}${circ(0,-4,29.3,g('red'))}
          ${stroke('M-26 -13Q-18 -35 7 -31',1.4,'#ffb09c','opacity=".8"')}
          <ellipse cx="-11" cy="-25" rx="10" ry="3" transform="rotate(-22 -11 -25)" fill="#ffcdc0" opacity=".34"/>
          ${circ(0,-4,28,g('metalGrain'),'opacity=".12"')}
        </g>

      </g>
      ${rect(73,171,58,23,3,'#102721','stroke="#d4ba89" stroke-width="1.2"')}
      <text class="degrees" x="102" y="189" font-size="19" font-weight="800" letter-spacing="1">37°</text>
      <text class="hit-label" x="262" y="189" font-size="15" font-weight="800" letter-spacing="1.6">HIT</text>
      <rect x="2" y="2" width="180" height="216" rx="8" fill="transparent" class="rotary interactive" data-id="angle${side}"/>
      <rect x="182" y="2" width="176" height="216" rx="8" fill="transparent" class="interactive hit" data-side="${side}" role="button" tabindex="0"/>`;
  }
  function cables() {
    const svg=$('#cables'), area=$('#bench').getBoundingClientRect();
    if(!area.width)return;
    const scope=$('#scope').getBoundingClientRect(), w=area.width;
    const casing=$('.case-shadow'), full=$('#bench').matches('.du,.zoom');
    if(casing)Object.assign(casing.style,{
      width:scope.width*(full?1:.98)+'px',height:scope.height*(full?1:.94)+'px',
      left:scope.left-area.left+(full?0:scope.width*.01)+'px',
      top:scope.top-area.top+(full?0:scope.height*.018)+'px'
    });
    const sidePath=side=>{
      const player=$('#paddle'+side).getBoundingClientRect(), r=player.width/360;
      const x=side?w+area.left-player.left-player.width/2:player.left+player.width/2-area.left;
      const y=player.top-area.top-12*r, h=Math.min(y*.72, 218*r);
      const d=`M${x} ${y} C${x} ${y-h*.73} ${x+40*r} ${y-h*1.35} ${x+159*r} ${y-h*.87} S${w*.4} ${(scope.top-area.top)+scope.height*.42} ${w*.5} ${(scope.top-area.top)+scope.height*.27}`;
      const lead=stroke(d,22*r,'#000','opacity=".5" transform="translate(3 9)" style="filter:blur(4px)"')+
        stroke(d,17*r,'#070909')+stroke(d,13*r,'#131515','transform="translate(0 -1)"')+
        stroke(d,7*r,'#232525','transform="translate(0 -3)"')+stroke(d,2.5*r,'#3b3d3a','transform="translate(0 -4)" opacity=".78"');
      return `<g transform="${side?`translate(${w} 0) scale(-1 1)`:''}">${lead}</g>`;
    };
    svg.innerHTML=sidePath(0)+sidePath(1);
  }
  function create() {
    const scope=$('#scope');
    $('#cables').insertAdjacentHTML('afterend','<div class="case-shadow"></div>');
    scope.innerHTML=front()+duMont();
    scope.append($('#glassSurface'));
    for(const id in duKnobs) {
      const needle=$('#needle-'+id),group=needle.parentNode;
      const control=group.querySelector('.interactive');
      knobs[id]={group,needle,control,original:group.getAttribute('transform')};
      needle.insertAdjacentHTML('beforeend',`<g class="wing" style="display:none">
        <path d="M-18 50L-16 -23 0 -62 16 -23 18 50Q0 61 -18 50" fill="url(#black)" stroke="#0f100f" stroke-width="2"/>
        ${stroke('M-7 46L-6 -26 0 -57',2.2,'#777971')}${stroke('M0 -59V-8',2,'#e6e2ce')}
      </g>`);
      scope.append(group);
    }
    [0,1].forEach(i=>$('#paddle'+i).innerHTML=paddle(i));
    cables();
    const ro=new ResizeObserver(cables);
    ['#bench','#scope','#paddle0'].forEach(sel=>ro.observe($(sel)));
  }
  return {create,cables,lead,setView};
})();
