/*
 * Original procedural model of a metal controller, relay bank and bench.
 * All waveforms are computed here. The pitches and contact intervals are
 * estimates informed by the reconstruction, not component measurements.
 */
(() => {
  'use strict';
  const Audio = window.AudioContext || window.webkitAudioContext;
  const rate = 32000;
  const radians = 2 * Math.PI / rate;
  const frames = ms => Math.round(ms * rate / 1000);
  const jitter = () => Math.random() * 2 - 1;
  // Stable mechanical profiles across sessions, with small run-time changes
  // in impact energy and effective tuning from one action to the next.
  function variation(seed) {
    return () => {
      seed = Math.imul(seed, 1664525) + 1013904223 | 0;
      return seed / 2147483648;
    };
  }
  let context, output, muted = false, roomOn = false, fan;
  let pressedAt = -Infinity, pending = false, lastStep = -Infinity, sideIndex = 0;
  const voices = new Set(), cache = new Map();

  // Inharmonic bending modes [Hz, free decay in ms, relative weight].
  // Mounting the parts on the chassis shortens the free decay in strike().
  // The spring, housing and relay frame radiate on different time scales.
  const parts = {
    button: [[730, 13, .23], [1490, 7, .23], [2650, 7, .57], [3145, 14, 1],
             [3290, 9, .42], [3840, 6, .27], [5350, 3, .46], [7510, 2, .26]],
    spring: [[870, 8, .18], [1580, 9, .17], [2570, 8, .45], [3020, 8, .46],
             [3160, 12, 1], [3550, 6, .65], [4930, 4, .45], [8020, 3, .23]],
    bank:   [[460, 13, .19], [1035, 23, 1], [1190, 19, .74], [1640, 9, .54],
             [2450, 18, .64], [2810, 15, .81], [3440, 10, .71], [3900, 9, .46],
             [5370, 6, .52], [7280, 4, .31], [8800, 3, .23]],
    arm:    [[550, 12, .21], [1175, 19, 1], [1255, 11, .46], [1630, 7, .34],
             [2290, 11, .45], [2670, 12, .53], [3210, 5, .45], [5440, 2, .35]],
    stop:   [[470, 10, .34], [930, 14, .38], [1460, 10, .54], [2205, 12, .67],
             [2445, 20, 1], [2710, 8, .48], [3460, 8, .40], [5020, 5, .57]],
    toggle: [[325, 10, .58], [660, 13, 1], [924, 12, .53], [1375, 8, .61],
             [1890, 10, .71], [2760, 11, .92], [4360, 4, .59], [6450, 2, .35]],
  };

  // Each line describes one mechanical event. Each impact has a delay in ms,
  // a resonator, a relative force, and an optional change in effective pitch.
  const events = {
    press:   [.39, [0, 'button', 1], [4.1, 'button', .62], [8.2, 'spring', .36]],
    release: [.29, [0, 'spring', 1], [3.1, 'spring', .44, .96]],
    hit:     [.45, [0, 'bank', 1], [5, 'arm', .53], [14, 'bank', .75, 1.03],
                   [23, 'stop', .51], [34, 'bank', .30], [49, 'arm', .16]],
    cross1:  [.27, [0, 'arm', .82], [3, 'arm', .30], [111, 'arm', .86],
                   [117, 'spring', .58]],
    cross2:  [.29, [0, 'arm', .85], [4, 'arm', .43], [54, 'arm', 1, 1.03],
                   [58, 'spring', .37]],
    bounce:  [.41, [0, 'stop', .80, .93], [4, 'arm', .36],
                   [31, 'stop', 1], [35, 'spring', .33, .85]],
    net:     [.36, [0, 'arm', 1], [6, 'bank', .42], [14, 'spring', .55],
                   [105, 'arm', .73], [110, 'stop', .77, 1.10]],
    reset:   [.46, [0, 'bank', .67], [11, 'stop', .92], [17, 'spring', .56],
                   [43, 'stop', 1], [50, 'arm', .74], [68, 'toggle', .24]],
    switch:  [.32, [0, 'toggle', .56], [12, 'toggle', 1], [17, 'spring', .39]],
    detent:  [.14, [0, 'toggle', .78, 1.25], [2, 'arm', .34, 1.13]],
  };

  // A contact bounces against its stop. Excite each damped mode with that
  // train of short impulses plus friction noise during the first milliseconds.
  function strike(data, random, ms, part, force, tuning = 1) {
    const start = frames(ms), limit = Math.min(data.length - start, frames(99));
    const excitation = new Float32Array(frames(17));
    let envelope = 1;
    for (let i = 0; i < excitation.length; i++) {
      excitation[i] = random() * envelope * .20;
      envelope *= .992;
    }
    excitation[0] += 1;
    excitation[frames(.28 + .10 * random())] -= .61;
    excitation[frames(1.11 + .16 * random())] += .43;
    excitation[frames(2.36 + .20 * random())] -= .23;

    // The recurrence produces a decaying sine after a unit impulse.
    for (const [hz, decay, weight] of parts[part]) {
      const w = hz * radians * tuning * (1 + random() * .007);
      const r = Math.exp(-1 / frames(decay * .68));
      const a = 2 * r * Math.cos(w), b = r * r;
      const scale = force * weight * Math.sin(w) * (1 + random() * .12);
      let prev = 0, old = 0;
      for (let i = 0; i < limit; i++) {
        const input = i < excitation.length ? excitation[i] : 0;
        const y = input + a * prev - b * old;
        data[start + i] += scale * y;
        old = prev; prev = y;
      }
    }
    // The impact excites a broadband rattle as well as the discrete modes.
    let low = 0, upper = 0, burst = 1;
    const friction = part === 'bank' ? 8.6 : part === 'arm' ? 2.8 : 4.2;
    for (let i = 0; i < frames(35); i++) {
      upper += .66 * (random() - upper);
      low += .24 * (upper - low);
      data[start + i] += force * burst * friction * (upper - low);
      burst *= .9968;
    }
  }

  function render(name) {
    const [level, ...blows] = events[name];
    const buffer = context.createBuffer(1, frames(blows.at(-1)[0] + 138), rate);
    const data = buffer.getChannelData(0);
    const random = variation(42 + name.charCodeAt(0) * 377 + name.length);
    for (const blow of blows) strike(data, random, ...blow);

    // Reflections from the cabinet, table and laboratory walls, with a
    // softer top end than the direct sound. No artificial electronic beep.
    const early = frames(3.9), wall = frames(13.2), far = frames(22.7);
    const room = new Float32Array(data.length);
    let dark = 0, body = 0, treble = 0, peak = 0;
    for (let i = 0; i < data.length; i++) {
      let echo = 0;
      if (i >= early) echo += .29 * room[i - early];
      if (i >= wall) echo -= .22 * room[i - wall];
      if (i >= far) echo += .21 * room[i - far];
      dark += .65 * (echo - dark);
      room[i] = data[i] + dark;
      treble += .64 * (room[i] - treble);
      body += .18 * (treble - body);
      data[i] = (treble + .87 * body) * Math.min(1, (data.length - i - 1) / frames(14));
      peak = Math.max(peak, Math.abs(data[i]));
    }
    const gain = level / Math.tanh(1.75);
    for (let i = 0; i < data.length; i++) {
      data[i] = gain * Math.tanh(1.75 * data[i] / peak);
    }
    return buffer;
  }

  // One seamless loop of the room texture. Integer cycles of North
  // American mains hum, a soft fan and low-passed air noise share the loop.
  function roomTone() {
    const buffer = context.createBuffer(1, rate * 2, rate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = jitter();
    let air = 0, dark = 0;
    // Prime the two filters from the end of the noise before the loop starts.
    for (let i = -frames(80); i < data.length; i++) {
      const input = data[i < 0 ? i + data.length : i];
      air += .28 * (input - air);
      dark += .044 * (air - dark);
      if (i < 0) continue;
      const t = i * radians;
      const hum = .26 * Math.sin(60 * t) + .47 * Math.sin(120 * t)
        + .43 * Math.sin(180 * t + .5) + .13 * Math.sin(900 * t);
      const motor = .32 * Math.sin(189 * t + .9 * Math.sin(1.5 * t))
        + .14 * Math.sin(357 * t + .4);
      data[i] = .006 * (hum + motor + .85 * air + 2.4 * dark);
    }
    return buffer;
  }

  function get(name) {
    if (!cache.has(name)) cache.set(name, name === 'room' ? roomTone() : render(name));
    return cache.get(name);
  }

  function unlock() {
    if (!Audio) return;
    if (!context) {
      try {
        context = new Audio({latencyHint: 'interactive'});
      } catch {
        return;
      }
      output = context.createGain();
      output.gain.value = muted ? 0 : 1;
      output.connect(context.destination);
      room(roomOn);
    }
    if (context.state !== 'running') context.resume().catch(() => {});
  }

  function room(on) {
    roomOn = Boolean(on);
    if (!context) return;
    if (roomOn && !muted && !fan) {
      const source = context.createBufferSource(), gain = context.createGain();
      source.buffer = get('room');
      source.loop = true;
      gain.gain.value = 0;
      source.connect(gain).connect(output);
      source.start();
      gain.gain.setTargetAtTime(1, context.currentTime, .085);
      fan = {source, gain};
    } else if ((!roomOn || muted) && fan) {
      fan.gain.gain.setTargetAtTime(0, context.currentTime, .028);
      fan.source.stop(context.currentTime + .17);
      fan = null;
    }
  }

  function mute(on) {
    muted = Boolean(on);
    if (context) {
      const t = context.currentTime;
      output.gain.setTargetAtTime(muted ? 0 : 1, t, .002);
      if (muted) {
        for (const source of voices) source.stop(t + .012);
        voices.clear();
        pending = false;
        pressedAt = -Infinity;
      }
      room(roomOn);
    }
  }

  function emit(name, at) {
    const source = context.createBufferSource(), gain = context.createGain();
    source.buffer = get(name);
    source.playbackRate.value = 1 + .014 * jitter();
    gain.gain.value = .83 + .05 * jitter();
    source.connect(gain).connect(output);
    voices.add(source);
    source.onended = () => {
      voices.delete(source);
      source.disconnect(); gain.disconnect();
    };
    source.start(Math.max(context.currentTime, at));
  }

  function play(name, side) {
    if (!context || muted) return;
    const t = context.currentTime;
    switch (name) {
      case 'press':
        pressedAt = t;
        pending = true;
        emit('press', t);
        break;
      case 'release':
        emit('release', Math.max(t, pressedAt + .060));
        break;
      case 'hit':
        // A human has usually already depressed the plunger. Automatic
        // players can report just the hit, so supply the missing attack.
        if (!pending || t - pressedAt > .10) {
          pressedAt = t;
          emit('press', t);
        }
        emit('hit', pressedAt + .013);
        pending = false;
        break;
      case 'cross':
        sideIndex = side === 0 || side === 1 ? side : 1 - sideIndex;
        emit(sideIndex ? 'cross1' : 'cross2', t);
        break;
      case 'detent':
        if (t - lastStep > .038) {
          emit('detent', t);
          lastStep = t;
        }
        break;
      case 'shift':
      case 'switch':
        emit('switch', t);
        break;
      case 'bounce':
      case 'net':
      case 'reset':
        emit(name, t);
        break;
    }
  }

  window.Sound = Object.freeze({unlock, play, mute, room});
})();
