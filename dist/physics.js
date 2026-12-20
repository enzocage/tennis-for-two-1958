// Tennis Programming, EH1-900-1-3. See TECHNIK.md for sources and assumptions.
// Units used below: V, MΩ, µF, s. MΩ × µF = s. Index 0 of amps/relays is unused.
(() => {
  'use strict';
  const STEP = 1 / 2000;
  const R_LEAK = 10, R_IN = 1, C_SHOT = 1, C_SNUB = 0.01;
  const C_SPEED = C_SHOT + C_SNUB, C_POSITION = 1, C_FLOOR = 10, C_NET = 5;
  const T_RECHARGE = 0.010 * C_FLOOR;
  const LIMIT = 100, END = 75, FLOOR = -12.75, NET = -2.25, START = 64.5;
  const G_BIAS = 79.54; // Sets |d²y/dt²| near the apex to 1.05 half-courts/s².
  const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
  const rail = x => clamp(x, -LIMIT, LIMIT);
  const isSide = n => n === 0 || n === 1;
  const PULSE = { 3: .024, 4: .024, 5: .020, 6: .075 };
  const RAD = Math.PI / 180;

  // Two opposed tracks on a dual 50 kΩ pot. Solve for wiper position p
  // such that (−7 + 103 p)/(98 − 64 p) equals the requested launch slope.
  // The compressed ends give a low smash and prevent a purely vertical shot.
  function paddle(side, setting, power) {
    let theta = setting * RAD;
    if (setting < 10) theta += (1 - setting / 10) * Math.atan2(-7, 98);
    if (setting > 60) theta += ((setting - 60) / 30) * (Math.atan2(96, 34) - Math.PI / 2);
    const slope = Math.tan(theta);
    const p = clamp((7 + 98 * slope) / (103 + 64 * slope), 0, 1);
    return {
      x: (side ? 1 : -1) * (98 - 64 * p) * power, y: (7 - 103 * p) * power,
      tau: C_SHOT * (.050 * p * (1 - p) + .00125)
    };
  }

  class TennisMachine {
    constructor(onEvent = () => {}) {
      this.onEvent = onEvent;
      this.time = 0;
      this._residual = 0;
      this.amps = new Float64Array(11);
      this.relays = Array(8).fill(false);
      this._pulses = Array(8).fill(null);
      this.angles = [37, 37];
      this._power = 1;
      this._manualReset = false;
      this._lengthPercent = this._netPercent = 100;
      this._edgeV = END;
      this._netV = NET;
      this._pot = this.angles.map((a, i) => paddle(i, a, this.power));
      this._bank = [{ x: 0, y: 0 }, { x: 0, y: 0 }];
      this.gravity = 1;
      this._ready(0);
    }

    get x() { return this.amps[7] / END; }
    get y() { return (this.amps[2] - FLOOR) / END; }
    get vx() { return -this._gain * this.amps[6] / (R_IN * C_POSITION * END); }
    get vy() { return -this._gain * this.amps[1] / (R_IN * C_POSITION * END); }
    get lengthPercent() { return this._lengthPercent; }
    get netPercent() { return this._netPercent; }
    get edge() { return this._lengthPercent / 100; }
    get net() { return (this._netV - FLOOR) / END; }
    get power() { return this._power; }
    set power(value) {
      if (!Number.isFinite(value)) return;
      this._power = clamp(value, .8, 1);
      // Operator trim affects both precharge supplies, never the active shot.
      this.setAngle(0, this.angles[0]);
      this.setAngle(1, this.angles[1]);
    }

    get manualReset() { return this._manualReset; }
    set manualReset(value) {
      this._manualReset = Boolean(value);
      if (this.state === 'out' || this.state === 'dead')
        this.turn = this.manualReset ? -1 : this.server;
    }

    setCourt(lengthPercent, netPercent) {
      const percent = (n, fallback) =>
        Number.isFinite(n) ? clamp(Math.round(n), 80, 110) : fallback;
      this._lengthPercent = percent(lengthPercent, this._lengthPercent);
      this._netPercent = percent(netPercent, this._netPercent);
      // Preserve 75 V per nominal half-court. Only the stop thresholds,
      // serve clamp and net reference move, not the integrator gains.
      this._edgeV = END * this.edge;
      this._netV = FLOOR + (NET - FLOOR) * this.netPercent / 100;
      if (this.state === 'ready') this.amps[7] = (this.server ? START : -START) * this.edge;
      this._sense();
      if (!this.relays[2] && Math.abs(this.amps[7]) >= this._edgeV) this._stop('out');
    }

    get gravity() { return this._g; }
    set gravity(value) {
      if (!Number.isFinite(value)) return;
      this._g = clamp(value, 0, 4);
      // 1959 variants: re-trim the position channels and compensate at A1
      // so the product of both gains still gives the selected acceleration.
      this._gain = clamp(Math.sqrt(this._g), .55, 1.50);
    }

    setAngle(side, degrees) {
      if (!isSide(side) || !Number.isFinite(degrees)) return;
      this.angles[side] = clamp(degrees, 0, 90);
      this._pot[side] = paddle(side, this.angles[side], this.power);
      if (this.relays[2]) this._precharge(side);
    }

    _precharge(side) {
      const bank = this._bank[side], pot = this._pot[side];
      bank.x = pot.x;
      bank.y = pot.y;
    }

    _ready(side) {
      this.server = this.turn = side;
      this.state = 'ready';
      this.lastHit = -1;
      this.bounces = 0;
      this._crossed = this._rolling = false;
      this._returnV = 0;
      this.amps.fill(0);
      this.amps[7] = (side ? START : -START) * this.edge;
      this._pulses.fill(null);
      this.relays.fill(false);
      this.relays[1] = side === 0; // the next actuation flips the ratchet
      this.relays[2] = true;
      this._precharge(0);
      this._precharge(1);
      this._sense();
    }

    reset(side = this.server) {
      this._ready(isSide(side) ? side : this.server);
      this.onEvent('reset', this.server);
    }

    shift() {
      this._ready(1 - this.server);
      this.onEvent('shift', this.server);
    }

    hit(side) {
      if (!isSide(side) || this.turn !== side) return false;
      if (this.state === 'out' || this.state === 'dead') {
        if (this.manualReset) return false;
        this._ready(side);
      }
      const a = this.amps, r = this.relays, bank = this._bank[side];
      this.state = 'play';
      this.lastHit = side;
      this.turn = -1;
      this._crossed = this._rolling = false;
      this.bounces = 0;
      // The selected pair of 1 µF capacitors shares charge with the two
      // permanently connected .01 µF suppressors. Position is continuous.
      a[6] = (C_SHOT * bank.x + C_SNUB * a[6]) / C_SPEED;
      a[1] = (C_SHOT * bank.y + C_SNUB * a[1]) / C_SPEED;
      r[1] = side === 1;
      r[2] = false;
      if (r[3]) {
        r[3] = false;
        this._pulses[3][1] = this.time;
      }
      this.onEvent('hit', side);
      return true;
    }

    _pulse(n) {
      this.relays[n] = true;
      this._pulses[n] = [this.time, this.time + PULSE[n]];
    }

    lastPulse(n) {
      return this._pulses[n]?.slice() ?? null;
    }

    // Detect end stops, court level and centre in the amplifier voltage domain.
    // Ry3/Ry4 correspond to the contacts on A1/A6. See the 1976 errata.
    _sense() {
      const a = this.amps;
      a[3] = -a[2];
      a[4] = rail(-10 * (a[2] - FLOOR));
      a[5] = -a[7];
      a[8] = rail(this._edgeV - a[7]);
      a[9] = rail(-this._edgeV - a[7]);
      a[10] = -a[7];
      this.relays[7] = a[5] < 0;
    }

    _advance() {
      const a = this.amps, r = this.relays;
      const idle = 1 - this.lastHit;
      const target = this._pot[idle], free = this._bank[idle];
      const k = -Math.expm1(-STEP / target.tau);
      free.x += (target.x - free.x) * k;
      free.y += (target.y - free.y) * k;

      // Integrate A6 and the area under A6 for A7 analytically. The net
      // pulse briefly adds its storage capacitor to the feedback loop.
      const tx = R_LEAK * (C_SPEED + (r[4] ? C_NET : 0));
      const dx = a[6] * Math.expm1(-STEP / tx);
      a[7] = rail(a[7] + this._gain * dx * tx / (R_IN * C_POSITION));
      a[6] += dx;

      if (!this._rolling) {
        const ty = R_LEAK * (C_SPEED + (r[3] ? C_FLOOR : 0));
        const limit = (this.gravity / this._gain) * G_BIAS * R_LEAK / R_IN;
        const dv = (a[1] - limit) * Math.expm1(-STEP / ty);
        const area = limit * STEP - dv * ty;
        // At saturation the second integrator still sees at most ±100 V.
        a[2] = rail(a[2] - this._gain * rail(area / STEP) * STEP / (R_IN * C_POSITION));
        a[1] = rail(a[1] + dv);
        // Ry3B normally charges the 10 µF return capacitor through 10 kΩ.
        this._returnV = r[3] ? -a[1] :
          this._returnV + (a[1] - this._returnV) * -Math.expm1(-STEP / T_RECHARGE);
      }
      const active = this._bank[this.lastHit];
      active.x = a[6];
      active.y = a[1];
    }

    _bounce() {
      const a = this.amps;
      a[2] = FLOOR;
      // Ry3A/B connects the delayed charge with opposite polarity.
      const rebound = (C_SPEED * a[1] - C_FLOOR * this._returnV) / (C_SPEED + C_FLOOR);
      this._pulse(3);
      this.bounces++;
      this._rolling = rebound >= -1.5;
      a[1] = this._rolling ? 0 : rebound;
      this._returnV = -a[1];
      this._sense();
      this.onEvent('bounce', this.x > 0 ? 1 : 0);
    }

    _centre() {
      this._crossed = true;
      this._pulse(5);
      if (this.amps[3] < -this._netV) {
        this.turn = 1 - this.lastHit;
        return;
      }
      this.state = 'net';
      this._netStopAt = this.time + .22;
      this._pulse(4);
      // Ry4 reverses A6 without touching the vertical channel.
      this.amps[6] *= (C_SPEED - C_NET) / (C_SPEED + C_NET);
      this.relays[1] = !this.relays[1];
      this.onEvent('net', this.lastHit);
    }

    _stop(reason) {
      const netFault = this.state === 'net';
      this.state = reason;
      const ownSide = this.manualReset && reason === 'dead' && !this._crossed;
      this.server = netFault || ownSide ? 1 - this.lastHit : this.lastHit;
      this.turn = this.manualReset ? -1 : this.server;
      this.amps[7] = clamp(this.amps[7], -this._edgeV, this._edgeV);
      this.amps[1] = this.amps[6] = 0;
      this.relays[2] = true;
      this._pulse(6);
      this._resetAt = this.time + .65;
      this._sense();
      this.onEvent(reason, this.server);
    }

    _tick() {
      this.time += STEP;
      if (this.state === 'ready') return;
      for (let n = 3; n <= 6; n++) {
        if (this.relays[n] && this.time + 1e-10 >= this._pulses[n][1]) this.relays[n] = false;
      }
      if (this.relays[2]) {
        if (!this.manualReset && this.time >= this._resetAt) this.reset();
        return;
      }
      this._advance();
      this._sense();
      const a = this.amps;
      if (!this._rolling && a[4] >= 0 && a[1] > 0) this._bounce();
      if (this.manualReset && this.state === 'play' && this.bounces >= 2)
        return this._stop('dead');
      if (!this._crossed && (this.lastHit ? a[10] >= 0 : a[10] <= 0)) this._centre();
      if (this.manualReset && this.state === 'net' && this.time >= this._netStopAt)
        return this._stop('out');
      if (a[8] <= 0 || a[9] >= 0) this._stop('out');
      else if (Math.abs(a[6]) < 0.05) this._stop('dead');
    }

    step(seconds) {
      if (!Number.isFinite(seconds) || seconds <= 0) return;
      this._residual += seconds;
      const ticks = Math.floor(this._residual / STEP + 1e-9);
      this._residual -= ticks * STEP;
      for (let n = 0; n < ticks; n++) this._tick();
    }
  }

  if (typeof window !== 'undefined') window.TennisMachine = TennisMachine;
  if (typeof module !== 'undefined' && module.exports) module.exports = TennisMachine;
})();
