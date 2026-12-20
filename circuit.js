// Live instrument for the supplied BNL "Tennis Programming" schematic.
// The relay shells follow the two reconstruction films, not the 1958 chassis.
(() => {
  'use strict';
  const many = (n, fn) => Array.from({length: n}, (_, i) => fn(i)).join('');
  const fmt = n => (n < -.05 ? '−' : n > .05 ? '+' : '') + Math.abs(n).toFixed(1).replace('.', ',');
  const names = {
    R1: ['Schrittrelais', 'Richtungswechsel', 'Mit jedem gültigen Tastendruck schaltet das Schrittrelais um. Seine Hilfsrelais legen die vorbereiteten Ladungen auf beide Geschwindigkeitsstufen. Während des Flugs steht I für die Bewegung nach rechts und II für die Bewegung nach links.'],
    R2: ['Startlage', 'Integratoren sperren', 'Die Kontakte Ry 2A und 2B überbrücken die Integrationskondensatoren für Y und X. Vor dem Aufschlag hält der Rechner den Ball in der Ausgangslage.'],
    R3: ['Boden', 'Rückprall am Boden', 'Beim Bodenkontakt schalten Ry 3A und 3B eine gespeicherte Ladung in den Vertikalzweig. Das kehrt die Fallbewegung um. Mit jedem Aufprall verliert der Ball Höhe.'],
    R4: ['Netz', 'Rückprall am Netz', 'Erreicht der Ball die Mitte zu tief, kehrt die Schaltung mit Ry 4A und 4B die horizontale Bewegung um. In der Höhe wirkt die Schwerkraft weiter.'],
    R5: ['Feldmitte', 'Durchgang durch die Mitte', 'Verstärker 10 überwacht die horizontale Position. Sein Signal verknüpft die Prüfung der Ballhöhe mit dem Durchgang durch die Netzebene.'],
    R6: ['Feldende', 'Spielzug beenden', 'Die Verstärker 8 und 9 vergleichen die Position mit den Grenzen bei −75 und +75 Volt. Zwei Dioden führen die Signale zum gemeinsamen Stopp an Ry 6.'],
    R7: ['Freigabe', 'Schlagtasten verriegeln', 'Die Umschaltung gibt die Taste auf der jeweiligen Feldseite frei. Die Verriegelung verhindert einen zweiten Schlag durch dieselbe Person.'],
    A1: ['vᵧ', 'Vertikale Geschwindigkeit', 'Die Spannung für die Schwerkraft gelangt über 1 MΩ zum ersten Integrator. Die Parallelschaltung aus 10 MΩ und Kapazität begrenzt die Geschwindigkeit.'],
    A2: ['y', 'Höhe des Balls', 'Die zweite Stufe integriert das Signal von Verstärker 1 mit 1 MΩ und 1 µF. Der Ausgang liefert die vertikale Ablenkspannung und speist die Höhenprüfung.'],
    A3: ['Netz', 'Vertikalsignal für das Netz', 'Zwei Widerstände von je 1 MΩ bilden einen Inverter. Erreicht der Ball die Mitte mit mindestens +2,25 V an A3, prallt er im Modell vom Netz ab.'],
    A4: ['Boden', 'Vertikalsignal für den Boden', 'Diese Stufe summiert das Höhensignal und eine Gleichspannung über zwei Eingänge von je 100 kΩ. Bei −12,75 V an A2 erreicht der Ausgang im Modell 0 V und löst den Bodenkontakt aus.'],
    A5: ['Sperre', 'Schlagfreigabe', 'Die invertierende Stufe erhält die X-Position von Verstärker 7 über einen Widerstand von 1 MΩ. Ihr Ausgang steuert das Verriegelungsrelais Ry 7.'],
    A6: ['vₓ', 'Horizontale Geschwindigkeit', 'Der Schlag überträgt die vorbereitete Ladung in die Rückkopplung von Verstärker 6. Der Widerstand parallel zum Kondensator bildet den Luftwiderstand nach.'],
    A7: ['x', 'Seitliche Position', 'Ein Widerstand von 1 MΩ und ein Kondensator von 1 µF integrieren das Geschwindigkeitssignal. Diese Spannung bestimmt die horizontale Ablenkung und die Abfragen der Feldgrenzen.'],
    A8: ['Grenze +', 'Positive Feldgrenze', 'Der Summierverstärker vergleicht das Positionssignal mit einer Referenz von −75 Volt. Die Diode am Ausgang lässt nur die für den Stopp benötigte Polarität durch.'],
    A9: ['Grenze −', 'Negative Feldgrenze', 'Eine Referenz von +75 Volt verschiebt den Nulldurchgang dieses Summierverstärkers zur gegenüberliegenden Feldgrenze. Beide Grenzsignale wirken auf Ry 6.'],
    A10: ['Mitte', 'Nulldurchgang', 'Die horizontale Position wechselt in der Feldmitte ihr Vorzeichen. Dieser invertierende Verstärker liefert das Signal für das Mittelrelais Ry 5.']
  };
  const probeAttrs = key => `data-probe="${key}" role="button" tabindex="0" aria-label="${key.replace('R','Ry ')} · ${names[key][1]}" aria-pressed="false"`;
  const gradients = [
    ['metal', '#675e4e #cec5ab #fff7dd #958f7f #dcd0ba #776c5c #373326'],
    ['silver','#504b40 #f5eacb #b5b4aa #606260 #999788 #323634',1],
    ['gun','#171819 #5b615c #333636 #121517 #292c29 #484c48 #111313'],
    ['brass','#321e0c #90643b #f7c482 #fff4bd #bd7d3b #805129 #251708'],
    ['coil','#25120b #67321a #a85928 #d88648 #9b4926 #6c2f19 #984e24 #29150e'],
    ['litCoil','#592304 #d56012 #ffb847 #fff4b1 #ffa547 #d35814 #fa9028 #8d3409'],
    ['lacquer','#222623 #3e4239 #242923 #21251f #191c18',1],
    ['plate','#b6aa89 #ece0bd #ccc2a1 #9f937a',1],
    ['glass','#a7dfde66 #80b7bc0d #94c2c105 #e4ffff18 #508e9618 #bce7ec44 #6fa7a71a'],
    ['rim','#d3f0e2 #71a0a3 #314143 #777d73 #bfd2c5',1],
  ].map(([id, colors, vertical]) => {
    const c = colors.split(' ');
    return `<linearGradient id="ttc-${id}" ${vertical?'x2="0" y2="1"':''}>${c.map((v,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${v}"/>`).join('')}</linearGradient>`;
  }).join('');
  const mat = id => `url(#ttc-${id})`;
  const rect = (x,y,w,h,fill,r=0,more='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`;
  const p = (d,stroke='#fff',sw=1,fill='none',more='')=>`<path d="${d}" stroke="${stroke}" stroke-width="${sw}" fill="${fill}" ${more}/>`;
  const circle = (x,y,r,fill,stroke='none',sw=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const t = (x,y,value,size=17,fill='currentColor',attrs='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" ${attrs}>${value}</text>`;
  const screw = (x,y,a,s=1)=>`<use href="#ttc-screw" transform="translate(${x} ${y}) rotate(${a}) scale(${s})"/>`;
  // Layering individual highlights over each lead keeps the wire bundles round at any zoom.
  const wireColors = [
    ['#180807','#70251d','#ae4732','#e38762'], ['#040506','#111311','#232524','#646861'],
    ['#100e0a','#675944','#908367','#d1bd95'], ['#030710','#132536','#264965','#5481a5']
  ];
  function wire(d, color, size=1) {
    return `<g stroke-linecap="round">${wireColors[color].map((c,k)=>p(d,c,[9,7.4,4.7,1.1][k]*size,'none',`transform="translate(0 ${[2,0,-1,-2][k]*size})"`)).join('')}</g>`;
  }
  function physicalDefs() {
    return `<defs>${gradients}
      <radialGradient id="ttc-bulb" cx=".38" cy=".35"><stop stop-color="#fffddf"/><stop offset=".5" stop-color="#ffd684"/><stop offset="1" stop-color="#f88533"/></radialGradient>
      <radialGradient id="ttc-glow"><stop stop-color="#ffa44d" stop-opacity=".85"/><stop offset="1" stop-color="#f80" stop-opacity="0"/></radialGradient>
      <pattern id="ttc-board" width="12" height="12" patternUnits="userSpaceOnUse">${circle(6,6,3.8,'#976331')}${circle(6,5.6,2.4,'#1f170c')}</pattern>
      <pattern id="ttc-winding" width="60" height="3.5" patternUnits="userSpaceOnUse"><path d="M0 .5H60" stroke="#291005" stroke-opacity=".75"/><path d="M0 1.5H60" stroke="#ffe2a3" stroke-opacity=".42"/></pattern>
      <pattern id="ttc-hairline" width="103" height="7" patternUnits="userSpaceOnUse"><path d="M0 1H103M0 4H103" stroke="#fff" stroke-opacity=".035"/><path d="M0 2H103M0 5H103" stroke="#000" stroke-opacity=".125"/></pattern>
      <g id="ttc-screw">
        ${circle(0,0,10,'#161714','#747567',1.3)}${circle(0,0,8.2,mat('silver'),'#292922')}${circle(0,0,6.8,mat('metal'))}
        ${p('M-6.7 1H6.7','#e8dabe',2)}${p('M-6.7 0H6.7','#24231f',2.4)}
      </g>
      <g id="ttc-resistor">
        ${rect(-39,-1.8,78,3.6,mat('silver'))}${rect(-23,-7,46,15,'#342b19',5)}${rect(-22,-7,44,13,mat('plate'),5)}
        ${['#492719','#181512','#a54c2f','#ad892d'].map((col,i)=>rect([-16,-9,-2,12][i],-7,4,13,col)).join('')}
        ${rect(-18,-5,35,2,'#ffffff45',1)}
      </g></defs>`;
  }
  // Armature pivots on the right, closes the lower contact and tensions the spring.
  function relay(i) {
    const a=17+i*47;
    return `<g ${probeAttrs('R'+i)} transform="translate(${50+(i-1)*176} 48)" class="ttc-physical">
      <title>Ry ${i} · ${names['R'+i][1]}</title>
      ${rect(-3,4,171,179,'#05050499',9)}
      ${rect(-1,0,165,176,mat('gun'),9,'stroke="#141614" stroke-width="3"')}
      ${rect(4,4,154,166,'#181714',6)}${rect(8,9,146,153,'#282820',5)}
      ${many(4,j=>rect(21+j*33,6,15,37,mat('metal'),2)+screw(28+j*33,16,a+j*29,.8))}
      ${rect(17,30,122,17,mat('gun'),3)}
      ${rect(24,44,17,91,mat('brass'),2)}
      ${rect(118,38,19,108,mat('metal'),2)}
      ${rect(51,129,84,20,mat('silver'),3)}
      ${rect(68,73,36,65,mat('gun'),7)}
      ${rect(57,78,58,8,mat('metal'),3)}
      ${rect(54,85,65,54,mat('coil'),6)}
      ${rect(54,85,65,54,mat('litCoil'),6,'class="ttc-hot"')}
      ${rect(54,85,65,54,mat('winding'),5)}
      ${rect(49,83,74,6,mat('gun'),2)}${rect(49,136,74,7,mat('gun'),2)}
      ${rect(16,31,43,9,mat('silver'),2)}${rect(22,74,37,8,mat('silver'),2)}
      ${circle(51,41,5,mat('brass'))}${circle(51,73,5,mat('brass'))}
      ${p('M132 76L132 110','#b49c7a',2)}
      ${many(10,j=>p('M126 '+(80+3*j)+'l12 2',mat('metal'),2.3))}
      <g class="ttc-arm">
        ${rect(40,56,95,10,mat('silver'),2)}
        ${rect(51,52,75,5,mat('metal'),2)}
        ${circle(51,56,5,mat('brass'))}${circle(51,66,5,mat('brass'))}
        ${rect(67,63,38,5,mat('gun'),1)}
      </g>
      ${screw(126,60,a,.92)}${screw(31,96,a+52,.8)}
      ${wire('M39 154C20 123 26 116 53 111',3,.69)}
      ${wire('M127 141Q130 153 89 153H61',1,.65)}
      ${rect(13,145,137,19,mat('gun'),3)}
      ${many(5,j=>screw(27+27*j,154,a+j*39,.81))}
      ${rect(5,2,152,163,mat('glass'),10,`stroke="${mat('rim')}" stroke-width="3"`)}
      ${rect(10,6,142,153,'none',7,'stroke="#c0dde875" stroke-width="1.5"')}
      ${p('M9 33V14Q9 5 26 5H144L25 12 13 61Z','none',0,'#fff9df78')}
      ${p('M9 89V23L82 7H116Z','none',0,'#e1f3eb13')}
      ${p('M144 25L152 16V142L148 103Z','none',0,'#b7d9de49')}
      ${p('M6 121V154Q6 164 21 164H41M145 3Q157 3 157 20V54','#ecffff8f',2)}
      ${rect(3,176,156,45,mat('gun'),4,'stroke="#161611" stroke-width="2"')}
      ${rect(6,179,150,39,mat('plate'),3,'class="ttc-tag"')}
      ${rect(7,180,148,37,mat('hairline'),3)}
      ${screw(17,198,a,.55)}${screw(145,198,a+38,.55)}
      ${t(70,196,'RY '+i,15,'#191a16','font-weight="bold" letter-spacing="1.6"')}
      ${t(81,212,names['R'+i][0],12.4,'#24221a','font-weight="bold"')}
      ${circle(109,190,7.7,'#29271f','#777159')}${circle(109,190,5.7,'#59301d','#100e0b')}${circle(107,188,1.5,'#fcdda95e')}
      <g class="ttc-hot">${circle(109,190,27,mat('glow'))}${circle(109,190,5.9,mat('bulb'))}</g>
      ${rect(-3,-3,168,228,'transparent',8,'class="ttc-contour"')}
    </g>`;
  }
  function rack(){
    return `<svg class="ttc-rack" viewBox="0 0 1318 300" role="group" aria-label="Sieben Relaisgruppen mit beweglichen Kontakten">
      ${physicalDefs()}
      ${rect(0,0,1318,300,mat('lacquer'),7)}
      ${rect(0,0,1318,300,mat('hairline'),7)}
      ${rect(32,12,1254,210,'#48321c',5,'stroke="#0e100f" stroke-width="7"')}
      ${rect(33,13,1252,208,mat('board'),4)}
      ${many(7,i=>`<g transform="translate(${113+176*i} 100) rotate(90)"><use href="#ttc-resistor" x="-43" y="71"/><use href="#ttc-resistor" x="21" y="71"/></g>`)}
      ${many(3,k=>wire(`M31 ${22+9*k} C392 ${-6+12*k} 801 ${64-9*k} 1285 ${22+7*k}`,[0,2,1][k]))}
      ${many(7,i=>many(3,k=>wire(`M${77+i*176+k*33} 62 C${77+i*176+k*34} ${12+k*4} ${204+i*176-k*24} ${3+k*5} ${215+i*176} ${59+k*34}`,[1,i%2?0:3,1][k],.78)))}
      ${many(7,i=>relay(i+1))}
      ${rect(25,278,1268,8,mat('gun'),3)}
      ${many(2,i=>screw(17+1284*i,20,i*11-29,1.26)+screw(17+1284*i,277,i*49+21,1.26))}
    </svg>`;
  }
  // Vector redrawing. Node coordinates are in the pixel coordinate system of
  // schaltplan.png. Electrical junctions have a dot; crossed nets are separate.
  const line = (d, key='') => p(d,'currentColor',2.45,'none',key?`data-wire="${key}"`:'');
  const joint = (...points)=>points.map(([x,y])=>circle(x,y,4.7,'currentColor')).join('');
  const ground = (x,y)=>line(`M${x} ${y}v6m-15 0h30m-25 6h20m-16 6h12m-8 6h4`);
  const label = (x,y,msg,size=17,attrs='')=>t(x,y,msg,size,'#c7c4a9',attrs);
  const resource = (x,y,heading)=>`<g transform="translate(${x} ${y}) rotate(${heading})">${p('M0 0L-15 -7V7Z','none',0,'currentColor')}</g>`;
  function resistor(x,y,msg,vert=0,shift=-17) {
    const body = `<g transform="translate(${x} ${y}) rotate(${vert?90:0})">${line('M-25 0h4l3 -7 6 14 6 -14 6 14 6 -14 6 14 6 -14 3 7h4')}</g>`;
    return body+label(vert?x+shift*1.95:x,vert?y+5:y+shift,msg,16);
  }
  function cap(x,y,msg,vert=0,shift=-21){
    return `<g transform="translate(${x} ${y}) rotate(${vert?90:0})">${line('M-18 0h12m12 0h12')}${p('M-6 -15V15M6 -15V15','currentColor',7)}</g>`+label(vert?x+shift*2.15:x,vert?y+5:y+shift,msg);
  }
  function diode(x,y,angle) {
    return `<g transform="translate(${x} ${y}) rotate(${angle})">${p('M-10 -9L8 0L-10 9Z M9 -10V10','currentColor',3,'#151c1c')}</g>`;
  }
  const contact =(x,y)=>circle(x,y,4.4,'#101917','currentColor',2.5);
  function changeover(x,y,i,rot=0,flip=1){
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip} 1)" data-contact="${i}">${line('M-22 28V12H-14 M22 28V12H14')}
      ${contact(0,-29)}${contact(-22,28)}${contact(22,28)}${p('M0 -25L-14 12','currentColor',3.3,'none','class="ttc-blade"')}</g>`;
  }
  function coil(x,y,i,rot=0,name='',dy=-32){
    return `<g ${probeAttrs('R'+i)} class="ttc-symbol"><title>Ry ${i} · ${names['R'+i][1]}</title>
      <g transform="translate(${x} ${y}) rotate(${rot})">
        ${rect(-45,-26,90,52,'transparent',5,'class="ttc-contour"')}
        ${rect(-32,-7,64,14,'none',1,'stroke="currentColor" stroke-width="2.4"')}
        ${line('M-15 23V-3c0-15 10-15 10 0s10 15 10 0s10-15 10 0V23')}
      </g>${name?t(x,y+dy,name,18):t(x-49,y+7,'Ry '+i,18)}</g>`;
  }
  function amp(x,y,i,down=false) {
    return `<g ${probeAttrs('A'+i)} class="ttc-symbol"><title>A${i} · ${names['A'+i][1]}</title>
      ${rect(x-34,y-35,70,70,'transparent',6,'class="ttc-contour"')}
      ${p('M-23 -27L25 0L-23 27Z','currentColor',3,'#111a18',`transform="translate(${x} ${y}) rotate(${down?90:0})"`)}
      ${t(x-(down?0:6),y+(down?1:7),i,20,'currentColor','font-weight="bold"')}</g>`;
  }
  function inputStage() {
    return [
      // The four sampled angle voltages in the X and Y paths.
      line('M518 1260V378H598V328 M518 573H572V545 M518 789H572V754 M518 989H575V953 M518 1192H578V1160','R1'),
      joint([518,573],[518,789],[518,989],[518,1192]),
      coil(613,305,1,0,'Ry 1B · 1C'),ground(628,328),coil(587,522,1,0,'Ry 1D · 1E'),ground(602,545),
      coil(587,731,1,0,'Ry 1K · 1L'),ground(602,754),coil(590,930,1,0,'Ry 1F · 1G'),ground(605,953),
      coil(593,1137,1,0,'Ry 1H · 1J'),ground(608,1160),
      ...[306,520,930,1136].map((y,i)=>{
        const k=i%2?-1:1,cy=y-58*k;
        return line(`M700 ${cy}h22M758 ${cy}h22V${y-29*k}M700 ${cy}V${y-29*k}`)+
          cap(740,cy,'1 µF',0,k===1?-20:30)+changeover(700,y,1,i%2*180,k)+changeover(780,y,1,i%2*180);
      }),
      line('M678 334V470H722V492 M758 334V492 M722 334V374H752q6 -12 12 0H870 M802 334H895V364'),
      resource(895,372,90),resistor(895,374,'50 k',0,26),line('M920 374H944V913H905V935 M944 913V960H970 M852 374V996'),
      line('M678 408H752q6 -12 12 0H846q6 -12 12 0H938q6 -12 12 0H1387V474','A1'),
      line('M758 440H846q6 -12 12 0H938q6 -12 12 0H1291V474 M678 492H647V608H846q6 -12 12 0H938q6 -12 12 0H999 M802 492H846q6 -12 12 0H938q6 -12 12 0H1024V598'),
      joint([678,408],[758,440],[852,374],[944,913]),label(1294,389,'VERT. − GT',19),
      resistor(1024,608,'50 k',0,29),resource(1024,607,90),line('M1049 608H1064V1127H905V1152 M980 608V854H1037V1108H803 M1064 1127H978V1152 M1064 1127H1090'),
      resource(1090,1127,0),label(1122,1133,'+100'),joint([980,608],[1064,1127]),
      p('M895 347H873V960H905M1024 579H884V1177H905','#958e7a',2,'none','stroke-dasharray="12 9"'),
      line('M700 705H643V644H653 M703 644H718 M719 631V657 M726 636V652 M776 631V657 M769 636V652 M776 644H805M780 705V677H747V654'),
      p('M726 644H769','#958e7a',2,'none','stroke-dasharray="8 5"'),resource(747,648,-90),resistor(678,644,'0.5 M'),
      changeover(700,734,1),changeover(780,734,1),line('M722 762V799H796q6 -12 12 0H1517M758 762V799 M678 762V832H1453V921H1695V979 M802 762V832'),
      joint([758,799],[802,832]),
      line('M722 958V996H905V985 M852 996H978V985 M978 996V1007 M802 958H899 M978 935V911 M678 958V1079H722V1108 M758 958V1108'),
      resource(978,911,-90),label(978,896,'+100'),ground(978,1007),resistor(905,960,'50 k',1,17),resistor(978,960,'5 k',1,15),
      resource(905,958,0),resource(971,960,0),joint([852,996],[905,996]),
      line('M678 1040H752q6 -12 12 0H1290 M758 1068H1209V1098H1408','A6'),
      joint([678,1040],[758,1068]),line('M678 1108H650V1226H978V1202 M802 1108H832V1177H899 M905 1202V1226 M905 1127H946V1177H971 M978 1226V1236'),
      ground(978,1236),resistor(905,1177,'50 k',1,17),resistor(978,1177,'5 k',1,15),resource(905,1177,0),resource(971,1177,0),
      joint([905,1226],[946,1127],[978,1127])
    ].join('');
  }
  function verticalStage(){
    return [
      label(1059,260,'VERT. SECTION',22),label(1579,335,'VERT. POSITION',19),
      line('M1168 546V522 M1168 596V614 M1175 571H1211 M1261 571H1321'),
      resource(1168,522,-90),label(1168,508,'−G'),resistor(1168,571,'',1),resource(1174,571,180),ground(1168,614),
      resistor(1236,571,'1 M'),amp(1344,571,1),
      line('M1291 474H1314 M1364 474H1387V614H1330V664 M1291 474V636H1324q6 -12 12 0H1361V664 M1291 512H1321 M1357 512H1387'),
      resistor(1339,474,'10 M'),cap(1339,512,'0.01 µF',0,28),joint([1291,474],[1387,474],[1291,512],[1387,512],[1291,571],[1387,571]),
      line('M1369 571H1452 M1420 571V594 M1420 644V664H1405 M1286 664H1240V680 M1308 721V750H1338 M1374 750H1383V721','A1'),
      changeover(1308,692,3,180,-1),changeover(1383,692,3,180),ground(1240,680),cap(1356,750,'10 µF',0,32),
      resistor(1420,619,'10 k',1,18),joint([1420,571]),label(1260,731,'Ry 3A'),label(1438,731,'Ry 3B'),
      resistor(1477,571,'1 M'),line('M1502 571H1557 M1526 571V437H1529 M1526 519H1559 M1595 519H1627'),
      changeover(1557,415,2,90),label(1482,422,'Ry 2A'),cap(1577,519,'1 µF'),amp(1580,571,2),
      line('M1605 571H1755M1627 571V390H2130V868 M1586 415H1627 M1672 571V593','A2'),
      joint([1526,519],[1627,519],[1627,415],[1627,571],[1526,571],[1672,571]),
      resource(2040,390,0),label(2040,374,'VERT.'),resistor(1672,618,'0.1 M',1,20),
      line('M1672 643V680 M1672 659H1644 M1594 659H1555 M1672 659H1728V681 M1728 731V749H1672'),
      resistor(1619,659,'0.1 M'),resource(1555,659,180),label(1541,642,'+DC'),resistor(1728,706,'1 M',1,16),joint([1672,659],[1672,749]),
      label(1826,693,'NET HEIGHT'),amp(1672,703,4,true),line('M1672 728V785H1705 M1705 815H1672V823','A4'),coil(1728,800,3,90,''),ground(1672,823),
      resistor(1780,571,'1 M'),line('M1805 571H1853 M1820 571V510H1845M1895 510H1922V571'),
      resistor(1870,510,'1 M'),label(1882,464,'NET BOUNCE',19),joint([1820,571],[1922,571]),amp(1876,571,3),
      line('M1901 571H1952V609H1941 M1941 639H1952V747H1970 M2027 769H1994V783','A3'),
      coil(1918,624,4,-90),diode(1952,690,90),changeover(1999,747,5,-90,-1),label(2080,754,'Ry 5'),ground(1994,783),
    ].join('');
  }
  function horizontalStage(){
    return [
      label(1335,914,'HOR. SPEED',19),label(1712,897,'HOR. INTEGRATOR',19),label(1795,1021,'END COURT'),label(2014,1021,'HOR. CENTER COURT'),
      line('M1290 1040H1332 M1290 1040V950H1324 M1374 950H1408V1216H1507 M1290 985H1331 M1367 985H1408 M1290 1040V1188H1402q6 -12 12 0H1507'),
      resistor(1349,950,'10 M'),cap(1349,985,'0.01 µF',0,28),amp(1355,1040,6),
      joint([1290,1040],[1290,985],[1408,985],[1408,1040],[1408,1098]),
      line('M1380 1040H1538 M1484 1040V1144H1507','A6'),resistor(1563,1040,'1 M'),joint([1484,1040]),
      changeover(1535,1166,4,90),changeover(1535,1238,4,90,-1),line('M1564 1166H1598V1184 M1598 1220V1238H1564 M1507 1260H1479V1280'),
      ground(1479,1280),cap(1598,1202,'5 µF',1,19),label(1474,1169,'Ry 4A'),label(1545,1291,'Ry 4B'),
      changeover(1546,799,2,-90),label(1546,856,'Ry 2B'),line('M1574 777H1604V1040 M1588 1040H1629 M1604 979H1632 M1668 979H1695V1040'),
      cap(1650,979,'1 µF'),joint([1604,979],[1604,1040],[1695,979],[1695,1040]),amp(1652,1040,7),
      line('M1677 1040H2130V1126 M1695 1040V1063 M1849 1040V1063 M1997 1040V1063 M1926 1040V1130q13 6 0 12V1238H1878V1339','A7'),
      joint([1849,1040],[1926,1040],[1997,1040]),resource(1955,1040,0),
      ...[1695,1849,1997].map((x,i)=>{
        const dx=[65,-52,55][i];
        return resistor(x,1088,'1 M',1,16)+line(`M${x} 1113V1162 M${x} 1136h${dx}V1160 M${x+dx} 1210V1235H${x} M${x} 1210V1235`)+
          resistor(x+dx,1185,'',1)+label(x+dx/2,1228,'1 M',14)+amp(x,1185,8+i,true)+joint([x,1136],[x,1235]);
      }),
      line('M1695 1136H1671 M1621 1136H1603 M1849 1136H1863 M1913 1136H1949'),
      resistor(1646,1136,'1 M'),resistor(1888,1136,'1 M'),resource(1603,1136,180),label(1577,1130,'−75 V'),resource(1949,1136,0),label(1964,1126,'+75 V'),
      line('M1695 1235V1357H1675 M1675 1387H1695V1404','A8'),diode(1695,1268,-90),coil(1652,1372,6,-90),ground(1695,1404),
      line('M1849 1235V1297H1695','A9'),diode(1745,1297,180),joint([1695,1297]),
      line('M1997 1235V1286H1975 M1975 1316H1997V1334','A10'),coil(1952,1301,5,-90),ground(1997,1334),
      resistor(1878,1364,'1 M',1,16),line('M1878 1389V1432 M1878 1410H1933V1430 M1933 1480V1501H1878'),
      resistor(1933,1455,'1 M',1,16),amp(1878,1455,5,true),joint([1878,1410],[1878,1501]),
      line('M1878 1480V1525H1855 M1855 1555H1878V1568','A5'),coil(1832,1540,7,-90),ground(1878,1568),label(2050,1450,'STROKE'),label(2050,1473,'INTERLOCK')
    ].join('');
  }
  function controlStage(){
    return [
      label(595,1279,'RATCHET',16),coil(591,1315,1,0,'Ry 1A',-18),resource(662,1343,180),
      label(636,1336,'60 V',15),label(636,1354,'DC',15),line('M518 1260H680V1286 M702 1343H662 M784 1343V1372 M606 1338V1372H866 M576 1338V1585H1028V1549'),
      changeover(702,1314,1,180,-1),changeover(784,1314,1,180),p('M711 1314H774','#958e7a',2,'none','stroke-dasharray="7 6"'),
      line('M762 1286V1256H866V1280q12 6 0 12V1315H1076V1412H1103 M806 1286H1070 M1094 1286H1216 M1127 1412H1159V1330H1216'),
      label(1101,1243,'P.B. N.O.'),label(1115,1458,'P.B.'),label(871,1351,'P.B.  N.O.'),
      line('M1070 1274H1094M1082 1274V1255M1103 1424H1127M1115 1424V1439 M866 1384H890M878 1384V1411 M840 1372V1394H977V1404'),
      ...[ [1070,1286],[1094,1286],[1103,1412],[1127,1412],[866,1372],[890,1372],[866,1394],[890,1394] ].map(([x,y])=>contact(x,y)),
      label(842,1436,'SHIFT SERVICE'),joint([784,1372],[840,1372],[1120,1372],[1189,1549],[1266,1549],[1028,1549],[1248,1480]),
      line('M890 1372H1070q6 -12 12 0H1153q6 -12 12 0H1189V1605 M1120 1372V1308H1159'),
      changeover(1188,1308,7,-90,-1),label(1251,1315,'Ry 7'),changeover(1005,1426,2,90),label(1032,1398,'Ry 2C'),
      line('M977 1448V1480H1022q6 -12 12 0H1183q6 -12 12 0H1266L1279 1505 M1266 1505V1549 M1034 1426V1480M1034 1480V1519H1028'),
      contact(1266,1480),contact(1266,1505),label(1317,1494,'STOP'),label(1317,1516,'N.O.'),
      coil(1005,1534,2,-90),line('M1028 1549H1137V1605 M1189 1549H1507 M1248 1480V1372H1292 M1349 1394H1367V1527H1564','R2'),
      changeover(1320,1394,4,90,-1),label(1373,1371,'Ry 4C*'),changeover(1536,1549,6,-90),
      label(1600,1556,'Ry 6'),resource(1189,1605,90),resource(1137,1605,90),label(1163,1630,'117 V.A.C.')
    ].join('');
  }
  function outputStage(){
    return [
      label(2146,300,'RELAY  LIST',19),
      ...['Ry 1   117 VAC · AUX. 10 kΩ DC DPDT','Ry 2   117 VAC','Ry 3   SENSITIVE + 3 PDT','Ry 4   SENSITIVE + DPDT','Ry 5   SENSITIVE','Ry 6   SENSITIVE','Ry 7   SENSITIVE'].map((m,i)=>label(2294,340+i*23,m)),
      line('M2160 920H2234 M2160 1178H2234 M2051 865V843 M2051 915V931 M2056 890H2109 M2103 920V963H2141 M2148 988V1000 M2148 938V933H2220'),
      ...['M2109 890L2160 920 M2109 1148L2160 1178','M2103 920H2160 M2103 1178H2160','M2130 868L2160 920 M2130 1126L2160 1178'].map((d,i)=>p(d,'currentColor',3,'none',`class="ttc-mux" data-channel="${i}"`)),
      resource(2234,920,0),resource(2234,1178,0),label(2270,925,'VERT.'),label(2269,1183,'HOR.'),
      ...[[2130,868],[2160,920],[2130,1126],[2160,1178],[2109,890],[2103,920],[2109,1148],[2103,1178]].map(([x,y])=>contact(x,y)),
      p('M2145 894L2173 874V1150L2145 1152','#b3ac92',2,'none','stroke-dasharray="10 8"'),
      resistor(2051,890,'',1),resource(2051,843,-90),resource(2055,890,180),ground(2051,931),label(2064,829,'+DC COURT'),
      resistor(2148,963,'',1),resource(2146,963,0),ground(2148,1000),resource(2220,933,0),label(2259,962,'50 VAC'),label(2080,953,'NET'),
      line('M2103 1178V1202H2279 M2286 1177V1152 M2286 1227V1242 M2109 1148H2073V1366H2125 M2132 1391V1407 M2132 1341V1322H2214'),
      resource(2286,1152,-90),resource(2282,1202,0),resistor(2286,1202,'',1),ground(2286,1242),label(2286,1135,'+DC'),label(2122,1196,'NET',15),label(2088,1128,'COURT'),
      resistor(2132,1366,'50 k',1,21),resource(2131,1366,0),ground(2132,1407),
      line('M2214 1322c17 0 17 14 0 14s-17 14 0 14s17 14 0 14s-17 14 0 14H2181V1407 M2229 1322V1378M2235 1322V1378 M2319 1322H2250c-17 0 -17 14 0 14s17 14 0 14s-17 14 0 14s17 14 0 14H2319'),
      ground(2181,1407),resource(2319,1322,0),resource(2319,1378,0),label(2280,1410,'117 VAC')
    ].join('');
  }
  function plan() {
    return `<svg class="ttc-drawing" viewBox="390 124 2110 1560" role="group" aria-label="Vektorzeichnung nach Tennis Programming, Brookhaven National Laboratory">
      ${rect(402,136,2086,1536,'none',1,'stroke="#b8ad89" stroke-width="2.5"')}
      ${many(8,i=>label(534+i*260,166,i+1)+line('M'+(404+i*260)+' 136v20'))}
      ${many(6,i=>label(431,272+i*256,String.fromCharCode(65+i))+line('M402 '+(136+i*256)+'h20'))}
      ${inputStage()}${verticalStage()}${horizontalStage()}${controlStage()}${outputStage()}
      ${line('M2110 1672V1511H2488M2110 1577H2488M2110 1623H2488')}
      ${label(2299,1541,'BROOKHAVEN NATIONAL LABORATORY',18)}${label(2299,1564,'UPTON, N.Y.',15)}
      ${label(2299,1608,'TENNIS PROGRAMMING',22)}${label(2299,1654,'SCHEMATIC    ·    EH1-900-1-3',18)}
    </svg>`;
  }
  const prompt = key => key[0]==='R' ? 'Ry '+key.slice(1) : key;
  const relayStatus = ['',['Stellung I','Stellung II'],['Frei','Gehalten'],['Ruhe','Rückprall'],['Ruhe','Rückprall'],['Ruhe','Durchgang'],['Ruhe','Stopp'],['Links','Rechts']];
  const viewMarkup=()=>`<section class="ttc-root" aria-label="Messplatz">
    <div class="ttc-toolbar">
      <div class="ttc-switch" role="group" aria-label="Darstellung">
        <button type="button" data-mode="bench" aria-pressed="true"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 5h20v14H2zM9 5v14M15 5v14M5.5 9v5M12 9v5M18.5 9v5"/></svg>Relaisbank</button>
        <button type="button" data-mode="plan" aria-pressed="false"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 13h6m0-5v10l9-5zm9 5h5M5 13V4h5m4 0h5v9M10 1v6m4-6v6"/></svg>Schaltplan</button>
      </div>
      <span class="ttc-guide">Relais oder Verstärker zum Messen wählen</span>
      <div class="ttc-zoom" hidden><button type="button" data-zoom="out" aria-label="Verkleinern">−</button><button type="button" data-zoom="full" aria-label="Gesamten Schaltplan anzeigen">100 %</button><button type="button" data-zoom="in" aria-label="Vergrößern">+</button></div>
      <div class="ttc-readout"><span></span><b></b></div>
    </div>
    <div class="ttc-stack"><div class="ttc-bank">${rack()}</div></div>
    <div class="ttc-sheet" hidden>
      ${plan()}
      <div class="ttc-focus">
        <strong>Ausschnitt</strong>
        <button type="button" data-focus="784,701,1.56">Schlagwinkel</button>
        <button type="button" data-focus="1576,550,2.77">Vertikalzweig</button>
        <button type="button" data-focus="1658,1130,2.65">Horizontalzweig</button>
        <button type="button" data-focus="1060,1438,2.73">Bedienlogik</button>
        <button type="button" data-focus="2190,988,1.84">Bildumschaltung</button>
      </div>
      <div class="ttc-mux-note">
        <strong>Bildumschaltung</strong>
        <svg viewBox="0 0 202 118" aria-hidden="true">
          ${many(3,i=>label(26,24+i*39,['Feld','Netz','Ball'][i],14)+
            p(`M54 ${20+i*39}H193`,'#637466',1)+
            p(`M54 ${28+i*39}h${i*46}v-16h46v16H192`,'#a4d5ba',1.8))}
          ${p('M54 3V115','#ffcc7c',2,'none','class="ttc-phase"')}
        </svg>
        <p>Germaniumtransistoren schalten die Bildsignale im Wechsel durch. Ein Zyklus dauert bei 36 Hz rund 27,8 ms. Das Modell teilt diese Zeit gleichmäßig auf.</p>
      </div>
    </div>
    <div class="ttc-probes" role="group" aria-label="Ausgänge der Operationsverstärker">
      ${many(10,i=>`<button type="button" ${probeAttrs('A'+(i+1))}><span>A${i+1} <em>${names['A'+(i+1)][0]}</em></span><b></b></button>`)}
    </div>
    <div class="ttc-details">
      <div class="ttc-chart">
        <div class="ttc-caption"><span></span><span>6 s &nbsp; / &nbsp; 1 s pro Teilung</span></div>
        <svg viewBox="0 0 654 150" role="img" aria-label="Spannungs- oder Kontaktverlauf der letzten sechs Sekunden">
          ${many(31,i=>p(`M${42+i*20} 10V128`,i%5===0?'#394c42':'#1f3029',1))}
          ${many(9,i=>p(`M42 ${10+i*14.75}H642`,i===4?'#455b4d':'#2c3a32',1))}
          ${many(7,i=>t(42+100*i,145,i===6?'0 s':i-6,12,'#a8b2a1'))}
          <g class="ttc-ticks"></g><path class="ttc-trace" fill="none" stroke-width="2.4" stroke-linejoin="round"/>
          <circle class="ttc-bead" cx="642" cy="69" r="3.5"/>
        </svg>
      </div>
      <div class="ttc-note"><div class="ttc-caption"><span></span><span></span></div><h3></h3><p></p></div>
    </div>
    <p class="ttc-fine"></p>
  </section>`;
  // The drawing keeps its intrinsic aspect ratio; zooming changes only its viewBox.
  function panZoom(svg, root){
    const full=[390,124,2110,1560], active=new Map();
    let scale=1,ox=390,oy=124,dragged=false,anchor;
    const bound=(x,min,max)=>Math.max(min,Math.min(x,max));
    const reset=root.querySelector('[data-zoom="full"]');
    function show(){
      const w=full[2]/scale, h=full[3]/scale;
      ox=bound(ox,390,2500-w);
      oy=bound(oy,124,1684-h);
      svg.setAttribute('viewBox',`${ox} ${oy} ${w} ${h}`);
      reset.textContent=Math.round(100*scale)+' %';
      root.querySelector('[data-zoom="out"]').disabled=scale<=1;
      root.querySelector('[data-zoom="in"]').disabled=scale>=8;
      svg.classList.toggle('ttc-enlarged',scale>1);
      svg.parentElement.classList.toggle('ttc-crop',scale>1);
    }
    function point(x,y) {
      return new DOMPoint(x,y).matrixTransform(svg.getScreenCTM().inverse());
    }
    function zoom(factor,center){
      const before=scale;
      scale=bound(scale*factor,1,8);
      const pt=center||{x:ox+1055/before,y:oy+780/before};
      ox=pt.x-(pt.x-ox)*before/scale;
      oy=pt.y-(pt.y-oy)*before/scale;
      show();
    }
    function touch(){
      const [a,b]=active.values();
      return {x:b?(a.x+b.x)/2:a.x, y:b?(a.y+b.y)/2:a.y, d:b?Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)):0};
    }
    root.querySelectorAll('[data-zoom]').forEach(btn=>btn.addEventListener('click',()=>{
      zoom(btn.dataset.zoom==='in'?1.5:btn.dataset.zoom==='out'?1/1.5:0);
    }));
    root.querySelectorAll('[data-focus]').forEach(btn=>btn.addEventListener('click',()=>{
      const [x,y,z]=btn.dataset.focus.split(',').map(Number);
      scale=z;ox=x-1055/z;oy=y-780/z;
      show();
      reset.focus({preventScroll:true});
    }));
    svg.addEventListener('wheel',ev=>{
      if(ev.ctrlKey||ev.metaKey)return;
      ev.preventDefault();
      zoom(ev.deltaY>0?.83:1.2,point(ev.clientX,ev.clientY));
    },{passive:false});
    svg.addEventListener('pointerdown',ev=>{
      if(ev.button!==0)return;
      if(!active.size)dragged=false;
      active.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});
      anchor=touch();
      ev.target.setPointerCapture(ev.pointerId);
    });
    svg.addEventListener('pointermove',ev=>{
      if(!active.has(ev.pointerId))return;
      active.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});
      const pos=touch();
      if(!dragged&&!pos.d&&Math.hypot(pos.x-anchor.x,pos.y-anchor.y)<4)return;
      dragged=true;
      const prev=point(anchor.x,anchor.y),next=point(pos.x,pos.y);
      ox+=prev.x-next.x;
      oy+=prev.y-next.y;
      if(anchor.d&&pos.d)zoom(pos.d/anchor.d,prev);
      else show();
      anchor=pos;
    });
    const release=e=>{
      active.delete(e.pointerId);
      if(active.size)anchor=touch();
    };
    svg.addEventListener('pointerup',release);
    svg.addEventListener('pointercancel',release);
    svg.addEventListener('click',ev=>{if(dragged&&ev.detail){ev.stopPropagation();ev.preventDefault();}},true);
    show();
  }
  const cacheText=(node,s)=>{if(node.textContent!==s)node.textContent=s;};
  let draw=()=>{};
  function mount(el,machine){
    el.innerHTML=viewMarkup();
    const root=el.firstElementChild, one=s=>root.querySelector(s), all=s=>Array.from(root.querySelectorAll(s));
    let selected='A2', isPlan=false, history=[], lastRendered=-1, lastSample=-1, lastRead=-1;
    const byId=all('[data-probe]'),contacts=all('[data-contact]'), wires=all('[data-wire]');
    const meters=all('.ttc-probes b'), led=one('.ttc-readout b'), display=one('.ttc-readout span');
    const trace=one('.ttc-trace'),bead=one('.ttc-bead'),pulses=new Map();
    const mux=all('.ttc-mux'),phaseMarker=one('.ttc-phase');
    const flags=Array(8).fill(null), series=all('.ttc-physical');
    const noteCode=one('.ttc-note .ttc-caption span'),noteValue=one('.ttc-note .ttc-caption span:last-child');
    panZoom(one('.ttc-drawing'),root);
    const word=Locale.t;
    function setMode(planView) {
      isPlan=planView;
      one('.ttc-stack').hidden=isPlan;
      one('.ttc-sheet').hidden=!isPlan;
      one('.ttc-guide').hidden=isPlan;
      one('.ttc-zoom').hidden=!isPlan;
      all('[data-mode]').forEach(btn=>btn.setAttribute('aria-pressed',String((btn.dataset.mode==='plan')===isPlan)));
      one('.ttc-fine').innerHTML=isPlan?
        'Vektorzeichnung nach dem Brookhaven-Plan „Tennis Programming“. Zum Vergrößern Mausrad oder zwei Finger verwenden. Ein Punkt kennzeichnet verbundene Leitungen. Die gekoppelten Schalter rechts stehen für den <a href="https://www.bnl.gov/about/history/firstvideo.php" target="_blank" rel="noopener">36-Hz-Bildwechsel</a> mit drei gleich langen Modellphasen. * Im Original steht Ry 3C. <a href="https://www.bnl.gov/about/docs/higinbotham_deposition.pdf" target="_blank" rel="noopener">Higinbotham korrigierte die Bezeichnung 1976 zu Ry 4C</a>. Die Relaisliste folgt der alten Zeichnung.':
        'Funktionsmodell nach dem Schaltplan von 1958. Die Gehäuse orientieren sich an den Relais der Nachbauten bei 00:38 in „The Original Video Game“ und 02:12 in „T42 – Tennis for Two 2011“. Die Anordnung ist rekonstruiert. Die Lampen zeigen kurze Impulse zur besseren Sichtbarkeit 160 ms lang. Die Kurven und Kontaktstellungen folgen der Modellzeit.';
      const note=one('.ttc-fine');
      const walker=document.createTreeWalker(note,NodeFilter.SHOW_TEXT);
      while(walker.nextNode()){
        const n=walker.currentNode;
        n.data=n.data.replace(n.data.trim(),word(n.data.trim()));
      }
    }
    function select(key){
      selected=key;
      const isRelay=key[0]==='R';
      root.classList.toggle('ttc-relay',isRelay);
      byId.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.probe===key)));
      wires.forEach(w=>w.classList.toggle('ttc-highlight',w.dataset.wire===key));
      contacts.forEach(g=>g.classList.toggle('ttc-highlight','R'+g.dataset.contact===key));
      one('.ttc-note h3').textContent=word(names[key][1]);
      one('.ttc-note p').textContent=word(names[key][2]);
      noteCode.textContent=word(isRelay?'Relaisgruppe':'Verstärker')+' '+prompt(key);
      display.textContent=prompt(key)+' · '+word(names[key][0]);
      one('.ttc-chart .ttc-caption span').textContent=prompt(key)+' · '+word(isRelay?'Kontaktstellung':'Ausgangsspannung');
      one('.ttc-ticks').innerHTML=(isRelay?[[26,'II'],[112,'I']]:[[14,'+100'],[73,'0'],[132,'−100']]).map(([y,v])=>t(18,y,v,12,'#a8b2a1')).join('');
      lastRendered=-1;
      lastRead=-1;
      draw(machine,0);
    }
    root.addEventListener('click',ev=>{
      const btn=ev.target.closest('[data-probe],[data-mode]');
      if(!btn)return;
      if(btn.hasAttribute('data-mode'))setMode(btn.dataset.mode==='plan');
      else select(btn.dataset.probe);
    });
    root.addEventListener('keydown',ev=>{
      if(!['Enter',' '].includes(ev.key)||ev.target.tagName==='BUTTON')return;
      const b=ev.target.closest('[data-probe]');
      if(b){ev.preventDefault();select(b.dataset.probe);}
    });
    function snapshot(m){
      return {t:m.time,a:[...m.amps],r:[...m.relays]};
    }
    function graph(m) {
      const idx=+selected.slice(1),relay=selected[0]==='R';
      const current=m.time,values=history.concat([snapshot(m)]);
      // Include very brief switch closures even on slow displays.
      if(relay&&idx>=3&&idx<=6){
        const edges=pulses.get(idx)||[];
        for(const [a,b] of edges){
          if (a>=current-6)values.push({t:a,r:{[idx]:true}});
          if (b<=current)values.push({t:b,r:{[idx]:false}});
        }
        values.sort((a,b)=>a.t-b.t);
      }
      let d='',prev,py;
      for(const sample of values){
        const x=+(642+(sample.t-current)*100).toFixed(2);
        const y=relay?(sample.r[idx]?22:108):+(69-.59*sample.a[idx]).toFixed(2);
        if(prev==null||sample.t-prev>.25)d+=`M${x} ${y}`;
        else if(relay)d+=`H${x}`+(y===py?'':'V'+y);
        else d+=`L${x} ${y}`;
        py=y;
        prev=sample.t;
      }
      trace.setAttribute('d',d);
      bead.setAttribute('cy',py);
    }
    draw=(m)=>{
      machine=m;
      const now=m.time,idx=+selected.slice(1),rel=selected[0]==='R';
      if(now<lastSample||now-lastSample>.25){
        history=[];pulses.clear();lastRendered=lastRead=lastSample=-1;
      }
      if(now-lastSample>=1/60){
        history.push(snapshot(m));
        lastSample=now;
      }
      while(history.length&&history[0].t<now-6)history.shift();
      for(let i=1;i<=7;i++){
        const v=!!m.relays[i];
        if(i>=3&&i<=6&&m.lastPulse){
          const pulse=m.lastPulse(i);
          if(!pulses.has(i))pulses.set(i,[]);
          const list=pulses.get(i);
          if(pulse&&pulse[0]>=now-6&&pulse[0]!==list.at(-1)?.[0])list.push(pulse);
          while(list.length&&list[0][0]<now-6)list.shift();
          const mostRecent=list.at(-1);
          series[i-1].classList.toggle('ttc-recent',!!mostRecent&&now-mostRecent[0]<.16);
        }
        if(flags[i]===v)continue;
        flags[i]=v;
        byId.forEach(b=>{if(b.dataset.probe==='R'+i)b.classList.toggle('ttc-on',v);});
        contacts.forEach(g=>{if(+g.dataset.contact===i)g.classList.toggle('ttc-on',v);});
        if(idx===i&&rel)lastRead=lastRendered=-1;
      }
      if(isPlan){
        const phase=(now*36)%1;
        mux.forEach((g,i)=>g.classList.toggle('ttc-channel',i===Math.floor(phase*3)));
        phaseMarker.setAttribute('transform',`translate(${(phase*138).toFixed(2)} 0)`);
      }
      // A manual reset or stroke can change voltages at a frozen simulation time.
      if(now!==lastRead||meters.some((meter,i)=>meter.textContent!==fmt(m.amps[i+1])+' V')){
        meters.forEach((meter,i)=>cacheText(meter,fmt(m.amps[i+1])+' V'));
        const value=rel?word(relayStatus[idx][+m.relays[idx]]):fmt(m.amps[idx])+' V';
        cacheText(led,value);cacheText(noteValue,value);lastRead=now;
        lastRendered=-1;
      }
      if(now!==lastRendered){graph(m);lastRendered=now;}
    };
    window.Circuit.translate=()=>{
      setMode(isPlan);
      select(selected);
    };
    setMode(false);
    select('A2');
  }
  window.Circuit={mount, update(machine,seconds){draw(machine,seconds);}};
})();
