'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const TennisMachine = require('../physics.js');

function close(actual, expected, tolerance = 1e-8) {
  assert.ok(Math.abs(actual - expected) < tolerance, `${actual} ≠ ${expected}`);
}

function advance(m, condition, max = 10) {
  const until = m.time + max;
  while (!condition() && m.time < until) m.step(.0005);
  assert.ok(condition(), `Timeout at t=${m.time}, state=${m.state}, x=${m.x}`);
}

test('Ry2 setzt die Anfangswerte, Ry7 sperrt das falsche Handgerät', () => {
  const m = new TennisMachine();
  assert.equal(m.state, 'ready');
  close(m.x, -.86);
  close(m.y, .17);
  close(m.net, .14);
  close(m.amps[2], 0);
  assert.equal(m.relays[2], true);
  assert.equal(m.hit(1), false);
  m.shift();
  close(m.x, .86);
  assert.equal(m.relays[7], true);
  assert.equal(m.hit(0), false);
  assert.equal(m.hit(1), true);
  assert.equal(m.hit(1), false);
  assert.ok(m.vx < 0 && m.vy > 0);
  assert.equal(m.relays[2], false);
  assert.equal(m.relays[1], true);
  m.reset();
  m.step(2);
  close(m.x, .86);
  close(m.y, .17);
});

test('A1, A2, A6 und A7 entsprechen der geschlossenen RC-Lösung im Freiflug', () => {
  const m = new TennisMachine();
  m.hit(0);
  const x = m.amps[7], u = m.amps[6], v = m.amps[1], t = .7;
  const tau = 10.1, decay = Math.exp(-t / tau), bias = 795.4;
  m.step(t);
  close(m.amps[1], bias + (v - bias) * decay);
  close(m.amps[2], (bias - v) * tau * (1 - decay) - bias * t);
  close(m.amps[6], u * decay);
  close(m.amps[7], x - u * tau * (1 - decay));
  close(m.amps[3], -m.amps[2]);
  close(m.amps[5], -m.amps[7]);
  close(m.amps[10], -m.amps[7]);
});

test('Poti lädt die freie Bank und verändert den bereits fliegenden Ball nicht', () => {
  const m = new TennisMachine(), ref = new TennisMachine();
  for (const machine of [m, ref]) machine.hit(0);
  m.setAngle(0, 0);
  m.setAngle(1, 70);
  m.step(1.2);
  ref.step(1.2);
  close(m.x, ref.x);
  close(m.y, ref.y);
  assert.equal(m.turn, 1);
  assert.equal(m.hit(0), false);
  const { x, y } = m;
  assert.ok(m.hit(1) && ref.hit(1));
  close(m.x, x);
  close(m.y, y);
  assert.ok(m.vx < 0 && m.vy > ref.vy && Math.abs(m.vx) < Math.abs(ref.vx));
  assert.equal(m.hit(0), false);
});

test('Freigabe beim Netzdurchgang und gedämpfter Rücksprung an Ry3', () => {
  const m = new TennisMachine();
  assert.equal(m.lastPulse(5), null);
  m.hit(0);
  advance(m, () => m.turn === 1);
  assert.ok(m.time > 1.06 && m.time < 1.11);
  assert.ok(m.x >= 0 && m.y > m.net && m.relays[5]);
  const [begin, end] = m.lastPulse(5);
  close(end - begin, .020);
  m.step(.020);
  assert.equal(m.relays[5], false);
  let vertical, horizontal;
  advance(m, () => {
    if (m.bounces) return true;
    vertical = m.vy;
    horizontal = m.vx;
    return false;
  });
  close(m.y, 0);
  assert.ok(m.relays[3] && vertical < 0 && m.vy > 0 && m.vy < -vertical);
  close(m.vx, horizontal, .0001);
  m.step(.024);
  assert.equal(m.relays[3], false);
  assert.equal(m.hit(1), true);
  assert.equal(m.bounces, 0);
});

test('Ry4 kehrt ausschließlich den horizontalen Kanal um, Netzfehler wechselt den Aufschlag', () => {
  const events = [];
  const m = new TennisMachine(name => events.push(name));
  m.setAngle(0, 16);
  m.hit(0);
  let vx, vy;
  advance(m, () => {
    if (m.state === 'net') return true;
    vx = m.vx;
    vy = m.vy;
    return false;
  });
  assert.ok(m.y <= m.net && m.relays[4] && m.relays[5]);
  close(m.vx, -vx * 3.99 / 6.01, .0001);
  close(m.vy, vy, .001);
  assert.ok(!m.hit(0) && !m.hit(1));
  advance(m, () => m.state === 'out');
  close(m.x, -1);
  assert.equal(m.server, 1);
  assert.ok(m.relays[6] && m.relays[2]);
  assert.equal(m.hit(0), false);
  assert.equal(m.hit(1), true);
  close(m.x, .86);
  assert.ok(m.vx < 0);
  assert.deepEqual(events.filter(name => name !== 'bounce'), ['hit', 'net', 'out', 'hit']);
});

test('Endkontakte A8/A9 stoppen beide Flugrichtungen und erlauben mehrere Bodenkontakte', () => {
  for (const side of [0, 1]) {
    const m = new TennisMachine();
    m.reset(side);
    m.setAngle(side, 75);
    m.hit(side);
    advance(m, () => m.bounces === 2);
    assert.equal(m.turn, 1 - side);
    advance(m, () => m.state === 'out');
    close(m.amps[side ? 9 : 8], 0);
    assert.equal(m.server, side);
    m.step(.66);
    assert.equal(m.state, 'ready');
    assert.equal(m.turn, side);
    assert.ok(m.relays[2] && !m.relays[6]);
  }
});

test('Zwei Sekunden bleiben bei verschiedenen Bildraten identisch', () => {
  const a = new TennisMachine(), b = new TennisMachine();
  a.hit(0);
  b.hit(0);
  a.step(2);
  for (let i = 0; i < 288; i++) b.step(1 / 144);
  assert.deepEqual(a.amps, b.amps);
  assert.deepEqual(a.relays, b.relays);
  assert.equal(a.time, b.time);
  assert.equal(a.bounces, b.bounces);
});

test('Filmabgleich für den Bogen 24,86–26,40 s aus The Original Video Game', () => {
  // User's 320×240 copy, frame number (zero-based), spot x, spot y.
  // Consecutive duplicates in the original frame stream are retained.
  const observations = [
    746,101,144, 748,113,136, 749,113,136, 750,113,136, 751,115,135,
    752,125,130, 753,125,130, 754,127,128, 755,137,125, 756,146,123,
    757,148,122, 758,148,122, 759,148,122, 760,149,121, 761,159,120,
    762,159,120, 763,161,119, 764,169,119, 765,169,119, 766,171,119,
    767,180,120, 768,180,120, 769,181,120, 770,194,123, 771,194,123,
    772,195,123, 773,204,126, 774,204,126, 775,206,127, 776,213,131,
    777,213,131, 778,214,131, 779,214,131, 780,222,136, 781,225,138,
    782,233,145, 783,233,145, 784,234,146, 785,239,151, 786,239,151,
    787,239,151, 788,239,151, 789,252,163, 790,255,164, 791,261,168
  ];
  const m = new TennisMachine();
  m.hit(0);
  // The rally begins mid-air. Inject the four fitted initial voltages only.
  m.amps[1] = -75 * .700;
  m.amps[2] = 75 * .226 - 12.75;
  m.amps[6] = -75 * .939;
  m.amps[7] = -75 * .557;
  let time = 24.86, xx = 0, yy = 0;
  for (let i = 0; i < observations.length; i += 3) {
    const t = observations[i] * 1001 / 30000;
    m.step(t - time);
    time = t;
    xx += (165 + 119 * m.x - observations[i + 1]) ** 2;
    yy += (173 - 119 * m.y - observations[i + 2]) ** 2;
  }
  const count = observations.length / 3;
  const rmsX = Math.sqrt(xx / count), rmsY = Math.sqrt(yy / count);
  assert.ok(rmsX < 3.6 && rmsY < 1.9, `RMS X=${rmsX} px, Y=${rmsY} px`);
});

test('Schwerkraftverhältnisse und Verstärkergrenzen aller drei Abgleiche', () => {
  for (const gravity of [.165, 1, 2.53]) {
    const m = new TennisMachine();
    m.gravity = gravity;
    m.hit(0);
    const initial = m.vy;
    m.step(.0005);
    const acceleration = (m.vy - initial) / .0005;
    close(acceleration + initial / 10.1, -gravity * 79.54 / 75.75, .0001);
    advance(m, () => m.turn === 1);
    for (let dial = 0; dial <= 90; dial += 3) {
      m.reset(0);
      m.setAngle(0, dial);
      m.hit(0);
      for (let n = 0; n < 800 && m.state !== 'out'; n++) {
        m.step(.02);
        assert.ok(m.x >= -1 && m.x <= 1 && m.y >= 0);
        assert.ok(m.amps.every(value => Number.isFinite(value) && Math.abs(value) <= 100));
      }
      assert.equal(m.state, 'out', `Regler ${dial} und g=${gravity}`);
    }
  }
});

test('Langer Ballwechsel beider Seiten über den gesamten Freigabebereich', () => {
  for (const [gravity, dial] of [[.165, 27], [1, 37], [2.53, 40]]) {
    const m = new TennisMachine();
    m.gravity = gravity;
    m.setAngle(0, dial);
    m.setAngle(1, dial);
    for (let n = 0; n < 32; n++) {
      const side = n % 2, at = .55 + .25 * ((n * .618) % 1);
      assert.equal(m.hit(side), true);
      advance(m, () => m.turn === 1 - side && Math.abs(m.x) > at);
      assert.equal(m.state, 'play');
    }
  }
});
