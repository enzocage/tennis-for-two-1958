// Local, model-based right-hand opponent. Only setAngle(1, …) and hit(1)
// are ever sent to the live instrument. Its clock belongs to the host.
(() => {
  'use strict';
  const LEVELS = {
    easy:   { reaction: .38, travel: .68, speed: 105, error: 5.0, late: .17, margin: .19 },
    normal: { reaction: .24, travel: .46, speed: 165, error: 2.8, late: .05, margin: .12 },
    hard:   { reaction: .13, travel: .24, speed: 245, error: 1.0, late: .005, margin: .07 }
  };
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const TAU = 10.1; // 10 MΩ × 1.01 µF, same free-flight circuit as physics.js

  // Capture an isolated prediction branch, including the floor capacitor's
  // charge. Constructing it separately keeps the audio/event handler detached.
  function forecast(m) {
    const sim = new m.constructor();
    sim.gravity = m.gravity;
    sim.setCourt(m.lengthPercent, m.netPercent);
    sim.manualReset = m.manualReset;
    sim.power = m.power;
    for (const side of [0, 1]) sim.setAngle(side, m.angles[side]);
    sim.hit(0);
    sim.bounces = m.bounces;
    sim.amps.set(m.amps);
    sim._crossed = true;
    sim._returnV = m._returnV;
    sim._rolling = m._rolling;
    sim.turn = 1;
    return sim;
  }

  class TennisAI {
    constructor(difficulty = 'normal', random = Math.random) {
      this.difficulty = difficulty;
      this.random = random;
      this.reset();
    }

    reset() {
      this.plan = null;
    }

    // Sample the actual paddle transfer curve on a dormant second machine.
    // A real return also includes 1/101 of the incoming velocity from C_SNUB.
    _velocities(m) {
      if (this._gravity === m.gravity && this._power === m.power) return this._shots;
      this._gravity = m.gravity;
      this._power = m.power;
      const probe = new m.constructor();
      probe.gravity = m.gravity;
      probe.power = m.power;
      const shots = [];
      for (let angle = 0; angle <= 66; angle += 2) {
        probe.reset(1);
        probe.setAngle(1, angle);
        probe.hit(1);
        shots.push({ angle, vx: probe.vx, vy: probe.vy });
      }
      this._shots = shots;
      return shots;
    }

    // At low operator power, a direct serve can be impossible. Check a few
    // steep serves on the actual RC model, including one floor rebound.
    _bankServe(m) {
      const probe = new m.constructor();
      probe.gravity = m.gravity;
      probe.setCourt(m.lengthPercent, m.netPercent);
      probe.power = m.power;
      probe.manualReset = m.manualReset;
      for (const dial of [90, 84, 76, 68, 60, 54, 48]) {
        probe.reset(1);
        probe.setAngle(1, dial);
        probe.hit(1);
        for (let i = 0; i < 80 && probe.turn < 0 && probe.state === 'play'; i++)
          probe.step(.05);
        if (probe.turn === 0 && probe.state === 'play')
          return dial;
      }
      return null;
    }

    _choose(m, serving, level) {
      const random = this.random;
      const reaction = level.reaction * (.9 + random() * .6);
      const late = !serving && random() < level.late;
      const end = serving ? Infinity :
        -TAU * Math.log1p(-clamp((m.edge - m.x) / (m.vx * TAU), 0, .999));
      const delay = serving ? .9 + .2 * random() :
        Math.max(reaction, Math.min(1.45, end * (level.travel + random() * .18)));
      const options = serving ? [delay] : [
        Math.max(reaction, delay * .79), delay, Math.min(1.7, delay * 1.25)
      ];
      const sim = serving ? null : forecast(m);
      const shots = this._velocities(m);
      const clearance = m.net + level.margin * (.72 + random() * .7);
      const landing = (.26 + random() * .53) * m.edge;
      const g = 79.54 / 75.75 * m.gravity;
      let elapsed = 0, best = Infinity, at = delay, angle = m.angles[1], predicted = 0;
      // Only three bounded predictions per rally stroke. All outgoing choices
      // are scored with the analytic RC solution, not frame-by-frame rollouts.
      for (const t of options) {
        if (t >= end - .02) break;
        if (sim) {
          sim.step(t - elapsed);
          elapsed = t;
          if (sim.state !== 'play') break;
        }
        const p = sim || m;
        for (const shot of shots) {
          // Account for finite dial movement and leave time for precharging.
          if (Math.abs(shot.angle - m.angles[1]) / level.speed + .055 > t) continue;
          const vx = -(shot.vx + p.vx / 101), vy = shot.vy + p.vy / 101;
          const u = p.x / vx, farU = (p.x + landing) / vx;
          if (u >= TAU || farU >= TAU) continue;
          const height = p.y + vy * u + g * TAU * (TAU * Math.log1p(-u / TAU) + u);
          const farY = p.y + vy * farU + g * TAU * (TAU * Math.log1p(-farU / TAU) + farU);
          const risk = Math.max(0, m.net + .035 - height);
          const score = 20 * risk + 2.5 * Math.abs(height - clearance) +
            .23 * Math.abs(farY) + .36 * Math.abs(t - delay);
          if (score < best) {
            best = score;
            at = t;
            angle = shot.angle;
            predicted = height;
          }
        }
      }
      if (serving && predicted < m.net + .015) {
        const lob = this._bankServe(m);
        if (lob !== null) return { serving, at, angle: lob, elapsed: 0 };
      }
      const jitter = (random() - random()) * (serving ? 1.5 : level.error);
      return {
        serving, at: late ? end + .04 : at,
        angle: clamp(angle + jitter, 0, 90), elapsed: 0
      };
    }

    step(m, dt) {
      const serve = m.state === 'ready' && m.server === 1;
      const incoming = m.state === 'play' && m.lastHit === 0;
      if (m.turn !== 1 || !(serve || incoming)) {
        this.reset();
        return;
      }
      if (!Number.isFinite(dt) || dt <= 0) return;
      const level = LEVELS[this.difficulty] || LEVELS.normal;
      if (!this.plan || this.plan.serving !== serve) this.plan = this._choose(m, serve, level);
      const plan = this.plan;
      const delta = Math.min(dt, .05);
      plan.elapsed += delta;
      const turn = level.speed * delta;
      const remaining = plan.angle - m.angles[1];
      if (Math.abs(remaining) > .0001)
        m.setAngle(1, m.angles[1] + clamp(remaining, -turn, turn));
      if (plan.elapsed >= plan.at && m.turn === 1) {
        m.hit(1);
        this.reset();
      }
    }
  }

  if (typeof window !== 'undefined') window.TennisAI = TennisAI;
  if (typeof module !== 'undefined' && module.exports) module.exports = TennisAI;
})();
