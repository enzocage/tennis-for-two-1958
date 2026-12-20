'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const TennisMachine = require('../physics.js');
const TennisAI = require('../ai.js');
const levels = ['easy', 'normal', 'hard'];
const gravity = [.165, 1, 2.53];
const dt = 1 / 120;
function seeded(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
function play(m, bot, done, seconds = 12) {
  for (let n = 0; n < seconds / dt; n++) {
    m.step(dt);
    bot.step(m, dt);
    if (done(m)) return;
  }
  assert.fail(`Zeitüberschreitung bei ${m.state}, x=${m.x}, t=${m.time}`);
}

test('Alle neun Kombinationen aus Spielstärke und Schwerkraft schlagen gültig auf', () => {
  for (const level of levels) for (const g of gravity) {
    const m = new TennisMachine(), bot = new TennisAI(level, seeded(1958));
    m.gravity = g;
    m.reset(1);
    m.setAngle(1, 90);
    play(m, bot, m => m.state === 'play');
    assert.ok(m.time >= .89 && m.time <= 1.11);
    assert.equal(m.lastHit, 1);
    play(m, bot, m => m.turn === 0 || m.state === 'net');
    assert.equal(m.turn, 0);
    assert.ok(m.y > m.net && m.vx < 0);
  }
});

test('Der Computer greift weder in Aufschlag noch in Ballflug des Menschen ein', () => {
  const m = new TennisMachine(), ref = new TennisMachine();
  const bot = new TennisAI('hard', seeded(1958));
  for (const t of [NaN, .01, 1, 50]) bot.step(m, t);
  assert.equal(m.turn, 0);
  m.hit(0);
  ref.hit(0);
  while (m.turn === -1) {
    m.step(dt);
    ref.step(dt);
    bot.step(m, dt);
    assert.deepEqual(m.amps, ref.amps);
    assert.equal(m.time, ref.time);
    assert.deepEqual(m.relays, ref.relays);
    assert.equal(m.angles[0], ref.angles[0]);
    if (m.turn === -1) assert.deepEqual(m.angles, ref.angles);
  }
});

test('Alle Spielstärken retournieren nach einer Reaktionszeit per echtem Taster', () => {
  for (const level of levels) for (const g of gravity) {
    const events = [];
    const m = new TennisMachine((event, side) => events.push([event, side]));
    const bot = new TennisAI(level, () => .5);
    m.gravity = g;
    m.hit(0);
    play(m, bot, m => m.turn === 1);
    const cross = m.time;
    play(m, bot, m => m.lastHit === 1);
    assert.ok(m.time - cross >= .12);
    assert.ok(m.x > 0 && m.x < 1 && m.vx < 0);
    assert.equal(m.angles[0], 37);
    play(m, bot, m => m.turn === 0 || m.state === 'net');
    assert.equal(m.turn, 0);
    assert.deepEqual(events.filter(([e]) => e === 'hit'), [['hit', 0], ['hit', 1]]);
  }
});

test('Ein später Gegner verpasst die Annahme und stiehlt den Folgeaufschlag nicht', () => {
  const bot = new TennisAI('easy', () => 0);
  const m = new TennisMachine();
  m.hit(0);
  play(m, bot, m => m.state === 'out');
  assert.equal(m.lastHit, 0);
  play(m, bot, m => m.state === 'ready');
  assert.equal(m.turn, 0);
  assert.equal(m.server, 0);
});

test('Große Zeitsprünge und Reset lösen keinen sofortigen Schlag aus', () => {
  const m = new TennisMachine(), bot = new TennisAI('normal', () => .5);
  m.reset(1);
  m.setAngle(1, 90);
  bot.step(m, 30);
  assert.ok(Math.abs(90 - m.angles[1]) <= 165 * .05);
  for (let i = 0; i < 80; i++) bot.step(m, dt);
  bot.reset();
  m.reset(1);
  for (let i = 0; i < 80; i++) bot.step(m, dt);
  assert.equal(m.state, 'ready');
  m.shift();
  bot.step(m, 1);
  assert.equal(m.turn, 0);
});

test('Schwer nimmt früher an, die Wahl des Winkels folgt der vorhergesagten Bahn', () => {
  function rally(level, setting) {
    const m = new TennisMachine(), bot = new TennisAI(level, () => .5);
    m.setAngle(0, setting);
    m.hit(0);
    play(m, bot, m => m.lastHit === 1);
    return { time: m.time, angle: m.angles[1] };
  }
  assert.ok(rally('hard', 37).time < rally('easy', 37).time);
  assert.notEqual(rally('hard', 37).angle, rally('hard', 80).angle);
});
