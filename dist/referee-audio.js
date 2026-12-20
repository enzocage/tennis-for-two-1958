// Original synthesized match cues. These are an optional accompaniment to the
// game, independent of the recorded Brookhaven contacts in sound.js.
(() => {
  'use strict';
  const Audio = window.AudioContext || window.webkitAudioContext;
  const rate = 24000, tau = 2 * Math.PI;
  const frames = seconds => Math.round(seconds * rate);
  const noise = () => Math.random() * 2 - 1;
  const ramp = x => Math.min(1, Math.max(0, x));
  const bank = new Map();
  let context, active, muted = false;

  // Blasts in seconds [start, breath length, strength], then time of brass.
  const score = {
    fault: {blasts: [[0, .142, .86]]},
    point: {blasts: [[0, .29, .97]]},
    game:  {blasts: [[0, .155, .93], [.227, .243, 1]]},
    set:   {blasts: [[0, .234, .94], [.324, .365, 1.02]], brass: .746},
    match: {blasts: [[0, .158, .98], [.233, .154, .92], [.463, .456, 1.04]], brass: .98},
  };

  // Two-pole air resonance. Excite it with turbulence rather than a second
  // stable oscillator, so the breath and the whistle's edge stay distinct.
  function resonator(hz, width) {
    const r = Math.exp(-Math.PI * width / rate);
    const a = 2 * r * Math.cos(tau * hz / rate), b = r * r;
    let prev = 0, older = 0;
    return input => {
      const y = input * (1 - r) + a * prev - b * older;
      older = prev; prev = y;
      return y;
    };
  }

  function whistle(out, start, duration, strength) {
    const first = frames(start), count = frames(duration);
    const pipe = resonator(2700, 620), jet = resonator(4320, 2600);
    const pitch = 2630 + 65 * (strength - .9) + 32 * noise();
    const spin = 28 + 3 * noise();
    let pea = Math.random() * tau, phase = 0, flutter = 0, drift = 0;
    for (let n = 0; n < count; n++) {
      const t = n / rate, remaining = duration - t;
      const air = ramp(t / .009) * ramp(remaining / .033);
      const pressure = (1 - Math.exp(-t / .011)) * ramp((remaining - .005) / .046);
      const voice = ramp((pressure - .21) / .57);
      drift = drift * .995 + .095 * noise();
      flutter = flutter * .82 + .55 * noise();
      pea += tau / rate * (spin * (.32 + .68 * pressure) + 3.7 * drift);
      // The pea briefly blocks the jet once per revolution, detuning it and
      // breaking up the tone. Its speed falls as the player runs out of air.
      const gap = .5 + .5 * Math.cos(pea);
      const occlusion = gap * gap * gap * gap;
      const hz = pitch - 389 * (1 - pressure) + 64 * Math.exp(-t / .055)
        - 65 * occlusion + 24 * drift + (33 + 85 * occlusion) * flutter;
      phase += tau * hz / rate;
      const body = Math.sin(phase) + .17 * Math.sin(2 * phase + .6)
        + .057 * Math.sin(3 * phase - .45);
      const breath = (.71 * pipe(noise()) + .43 * jet(noise())) *
        (1.3 - .68 * voice + .5 * occlusion);
      out[first + n] += .083 * strength * air *
        (voice * body * (1 - .72 * occlusion + .046 * drift) + breath);
    }
  }

  // A small mono horn section. A short lip scoop, staggered attacks, changing
  // harmonic brightness and tiny tuning differences keep the chords alive.
  function horn(out, start, duration, midi, level, brightness) {
    const f = 440 * 2 ** ((midi - 69) / 12) * (1 + noise() * .0028);
    const offset = frames(start + .004 * noise()), n = frames(duration);
    const rateVib = 5.3 + .4 * noise();
    const harmonics = Array.from({length: 9}, (_, k) => .58 + .68 * ramp(((k + 1) * f - 340) / 860));
    let phase = tau * Math.random();
    for (let i = 0; i < n; i++) {
      const t = i / rate, tail = duration - t;
      const tongue = Math.exp(-t / .026);
      const env = ramp(t / .017) * ramp(tail / .058) * (.72 + .28 * tongue);
      const vibrato = .005 * Math.sin(tau * rateVib * t) * ramp(t / .21);
      phase += tau * f / rate * (1 - .063 * tongue + vibrato + .006 * noise());
      const edge = brightness * (.65 + .22 * tongue + .14 * env);
      // Recurrence for sin(k * phase) with a moving spectral envelope.
      const c = 2 * Math.cos(phase);
      let a = 0, b = Math.sin(phase), weight = 1, sum = 0;
      for (let k = 0; k < harmonics.length; k++) {
        sum += weight * b * harmonics[k];
        const next = c * b - a;
        a = b; b = next;
        weight *= edge;
      }
      out[offset + i] += level * env * (Math.tanh(sum) + .12 * tongue * noise());
    }
  }

  function fanfare(out, at, match) {
    // Original call in B flat. The match cadence adds a sixth.
    const notes = match
      ? [[0, .128, 65, 58], [.148, .112, 70, 62], [.276, .105, 74, 65],
         [.415, .241, 77, 70], [.701, .144, 74, 65], [.86, .51, 82, 74]]
      : [[0, .124, 65, 58], [.143, .124, 69, 60], [.293, .389, 70, 62]];
    for (const [t, duration, lead, harmony] of notes) {
      horn(out, at + t, duration, lead, .112, .96);
      horn(out, at + t + .008, duration, harmony, .084, .91);
      horn(out, at + t + .013, duration, harmony - 12, .077, .85);
    }
    const [, hold] = notes[notes.length - 1];
    const end = at + notes[notes.length - 1][0];
    horn(out, end + .012, hold, 53, .089, .84);
    horn(out, end + .015, hold, 58, .070, .89);
    if (match) horn(out, end + .011, hold, 67, .058, .82);

    // A restrained snare pickup and a brushed cymbal under the last chord.
    const snare = resonator(2450, 3300), metal = resonator(6120, 3500);
    for (const t of [at - .032, end - .115, end - .065, end]) {
      for (let i = 0; i < frames(.12); i++) {
        const dt = i / rate;
        out[frames(t) + i] += .048 * ramp(dt / .002) * Math.exp(-dt / .028) *
          (snare(noise()) + .48 * Math.sin(tau * (247 - 540 * dt) * dt));
      }
    }
    for (let i = 0; i < frames(hold); i++) {
      const t = i / rate;
      out[frames(end) + i] += .042 * ramp(t / .008) * Math.exp(-t / .142) * metal(noise());
    }
  }

  function finish(data) {
    // Small room, mono pickup and restrained radio bandwidth. All delay lines
    // are printed into the cue, so muting it also cuts its reverberation.
    const taps = [.0191, .0287, .0371, .0479].map(frames);
    const tail = new Float32Array(data.length);
    let low = 0, top = 0, high = 0;
    for (let i = 0; i < data.length; i++) {
      let reflected = 0;
      for (const d of taps) if (i >= d) reflected += tail[i - d];
      tail[i] = data[i] + .17 * reflected;
      const raw = data[i] + .095 * reflected;
      low += .038 * (raw - low);
      top += .76 * (raw - low - top);
      high += .76 * (top - high);
      data[i] = .58 * Math.tanh(1.95 * high) * ramp((data.length - i - 1) / 620);
    }
  }

  function render(name) {
    const cue = score[name];
    const [last, length] = cue.blasts[cue.blasts.length - 1];
    const duration = cue.brass ? cue.brass + (name === 'match' ? 1.40 : .72) : last + length;
    const buffer = context.createBuffer(1, frames(duration + .22), rate);
    const data = buffer.getChannelData(0);
    for (const blast of cue.blasts) whistle(data, ...blast);
    if (cue.brass) fanfare(data, cue.brass, name === 'match');
    finish(data);
    return buffer;
  }

  function unlock() {
    if (!Audio) return;
    if (!context) {
      try {
        context = new Audio({latencyHint: 'interactive'});
      } catch {
        // A browser may temporarily have no audio device. Retry next gesture.
        return;
      }
      if (window.requestIdleCallback) {
        const pending = Object.keys(score);
        const warm = () => {
          const cue = pending.shift();
          if (!bank.has(cue)) bank.set(cue, render(cue));
          if (pending.length) window.requestIdleCallback(warm);
        };
        window.requestIdleCallback(warm);
      }
    }
    if (context.state !== 'running') context.resume().catch(() => {});
  }

  function stop() {
    if (!active) return;
    const t = context.currentTime;
    active.gain.gain.setTargetAtTime(0, t, .0011);
    active.source.stop(t + .006);
    active = null;
  }

  function play(name) {
    if (!context || muted || !Object.hasOwn(score, name)) return;
    if (!bank.has(name)) bank.set(name, render(name));
    stop();
    const source = context.createBufferSource(), gain = context.createGain();
    source.buffer = bank.get(name);
    source.playbackRate.value = 1 + .009 * noise();
    source.connect(gain).connect(context.destination);
    active = {source, gain};
    source.onended = () => {
      source.disconnect(); gain.disconnect();
      if (active?.source === source) active = null;
    };
    source.start();
  }

  function mute(on) {
    muted = Boolean(on);
    if (muted) stop();
  }

  window.RefereeSound = Object.freeze({unlock, play, mute});
})();
