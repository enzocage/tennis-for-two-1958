'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const TennisMachine = require('../physics.js');
const TennisAI = require('../ai.js');
const close = (x, y, d = 1e-8) => assert.ok(Math.abs(x - y) < d, `${x} ≠ ${y}`);

function until(m, condition, bot) {
  for (let i = 0; i < 2400; i++) {
    m.step(1 / 120);
    if (bot) bot.step(m, 1 / 120);
    if (condition(m)) return;
  }
  assert.fail(`Zeitüberschreitung bei ${m.state}, x=${m.x}`);
}

test('Unveränderte Grundstellung und begrenzte Abgleichwerte', () => {
  const m = new TennisMachine();
  assert.equal(m.power, 1);
  assert.equal(m.manualReset, false);
  close(m.edge, 1);
  close(m.net, .14);
  m.setCourt(20, 200);
  close(m.edge, .8);
  close(m.net, .154);
  m.setCourt(NaN, 95.6);
  assert.equal(m.lengthPercent, 80);
  assert.equal(m.netPercent, 96);
  m.power = .2;
  assert.equal(m.power, .8);
  m.power = 2;
  assert.equal(m.power, 1);
});

test('Einstellbare Endkontakte und Bereitschaftspositionen bei konstantem Ablenkmaßstab', () => {
  for (const length of [80, 90, 100, 110]) for (const side of [0, 1]) {
    const m = new TennisMachine();
    m.reset(side);
    m.setCourt(length, 100);
    const s = side ? 1 : -1;
    close(m.x, s * .86 * length / 100);
    close(m.amps[7], s * 64.5 * length / 100);
    close(m.y, .17);
    m.setAngle(side, 46);
    m.hit(side);
    until(m, m => m.state === 'out');
    close(m.x, -s * m.edge);
    close(m.amps[7], -s * 75 * length / 100);
    close(m.amps[side ? 9 : 8], 0);
    m.step(.7);
    assert.equal(m.state, 'ready');
    close(m.x, s * .86 * length / 100);
  }
});

test('Die tatsächliche Netzhöhe entscheidet über denselben flachen Schlag', () => {
  for (const height of [80, 110]) {
    const m = new TennisMachine();
    m.setCourt(100, height);
    m.setAngle(0, 28);
    m.hit(0);
    until(m, m => m.turn === 1 || m.state === 'net');
    assert.equal(m.state, height === 80 ? 'play' : 'net');
    close(m.net, .14 * height / 100);
  }
});

test('Die Leistung skaliert beide Vorladungen, der aktuelle Schlag bleibt unberührt', () => {
  for (const side of [0, 1]) {
    const m = new TennisMachine(), ref = new TennisMachine();
    m.power = .82;
    m.reset(side);
    ref.reset(side);
    m.hit(side);
    ref.hit(side);
    close(m.vx, .82 * ref.vx);
    close(m.vy, .82 * ref.vy);
    const before = [...m.amps];
    m.power = 1;
    assert.deepEqual([...m.amps], before);
    m.reset(side);
    m.hit(side);
    close(m.vx, ref.vx);
    close(m.vy, ref.vy);
  }
});

test('Manuelle Sperre ab dem zweiten Aufprall, nur Reset oder Wechsel löst sie', () => {
  const m = new TennisMachine();
  m.manualReset = true;
  m.setAngle(0, 75);
  m.hit(0);
  until(m, m => m.bounces === 1);
  assert.equal(m.state, 'play');
  assert.equal(m.turn, 1);
  until(m, m => m.bounces === 2);
  assert.equal(m.state, 'dead');
  assert.equal(m.turn, -1);
  assert.equal(m.server, 0);
  close(m.y, 0);
  const x = m.x;
  m.step(5);
  close(m.x, x);
  assert.ok(!m.hit(0) && !m.hit(1));
  m.shift();
  assert.equal(m.state, 'ready');
  assert.ok(m.hit(1));
});

test('Netzfehler zeigt kurz den Rückprall und blockiert auch die KI bis zum Reset', () => {
  const m = new TennisMachine(), bot = new TennisAI('hard', () => .5);
  m.manualReset = true;
  m.setAngle(0, 16);
  m.hit(0);
  until(m, m => m.state === 'net', bot);
  const t = m.time;
  assert.ok(m.vx < 0);
  until(m, m => m.state === 'out', bot);
  close(m.time - t, .22, .01);
  assert.ok(m.x < 0 && m.x > -.5);
  m.step(5);
  bot.step(m, 5);
  assert.ok(!m.hit(1));
  assert.equal(m.turn, -1);
  assert.equal(m.server, 1);
  m.reset();
  assert.equal(m.turn, 1);
  until(m, m => m.state === 'play', bot);
  assert.equal(m.lastHit, 1);
});

test('Feldrand sperrt im manuellen Modus unabhängig von der Anzahl der Sprünge', () => {
  const m = new TennisMachine();
  m.manualReset = true;
  m.hit(0);
  until(m, m => m.state === 'out');
  close(m.x, 1);
  m.step(3);
  assert.ok(!m.hit(0));
  assert.equal(m.state, 'out');
  m.manualReset = false;
  m.step(.01);
  assert.equal(m.state, 'ready');
});

test('KI passt ihre Aufschläge an kurze und lange Plätze mit reduzierter Leistung an', () => {
  const bot = new TennisAI('normal', () => .5);
  for (const g of [.165, 1, 2.53]) for (const length of [80, 110]) for (const power of [.8, 1]) {
    const m = new TennisMachine();
    m.gravity = g;
    m.power = power;
    m.manualReset = true;
    m.setCourt(length, length);
    m.reset(1);
    bot.reset();
    until(m, m => m.turn === 0 || ['net', 'out', 'dead'].includes(m.state), bot);
    assert.equal(m.turn, 0, `g=${g}, Platz=${length}, Leistung=${power}`);
  }
});
