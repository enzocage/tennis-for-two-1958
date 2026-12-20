'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const TennisScore = require('../scoring.js');

function points(s, side, n = 1) {
  let cue;
  while (n-- > 0) cue = s.point(side);
  return cue;
}
function games(s, side, n = 1) {
  return points(s, side, 4 * n);
}
function startTie(s) {
  games(s, 0, 5);
  games(s, 1, 5);
  games(s, 0);
  assert.equal(games(s, 1), 'game');
  assert.equal(s.tiebreak, true);
  assert.equal(s.call, 'Tiebreak');
  assert.deepEqual(s.games, [6, 6]);
}

test('Aufschlagfehler, zweiter Versuch und Doppelfehler', () => {
  const s = new TennisScore();
  assert.equal(s.server, 0);
  assert.equal(s.winner, null);
  assert.equal(s.call, '');
  assert.equal(s.fault(), 'fault');
  assert.equal(s.attempt, 2);
  assert.deepEqual(s.labels, ['0', '0']);
  assert.equal(s.fault(), 'point');
  assert.equal(s.attempt, 1);
  assert.deepEqual(s.labels, ['0', '15']);
  s.fault();
  s.point(0);
  assert.equal(s.attempt, 1);
  points(s, 1, 2);
  assert.deepEqual(s.labels, ['15', '40']);
  assert.equal(s.call, 'Breakball');
  s.fault();
  assert.equal(s.fault(), 'game');
  assert.deepEqual(s.games, [0, 1]);
  assert.equal(s.server, 1);
  assert.equal(s.attempt, 1);
});

test('Wiederholter Einstand und Vorteil für beide Seiten', () => {
  const s = new TennisScore();
  points(s, 0, 3);
  points(s, 1, 3);
  for (let i = 0; i < 12; i++) {
    assert.deepEqual(s.labels, ['40', '40']);
    assert.equal(s.call, 'Einstand');
    s.point(i % 2);
    assert.deepEqual(s.labels, i % 2 ? ['–', 'V'] : ['V', '–']);
    assert.equal(s.call, 'Vorteil · ' + (1 + i % 2));
    s.point(1 - i % 2);
  }
  assert.equal(points(s, 0, 2), 'game');
  assert.equal(s.server, 1);
  assert.deepEqual(s.labels, ['0', '0']);
});

test('Bei 5:5 reicht ein Spiel nicht, bei 7:5 ist der Satz beendet', () => {
  const s = new TennisScore();
  games(s, 0, 5);
  games(s, 1, 5);
  points(s, 0, 3);
  assert.equal(s.call, '');
  assert.equal(s.point(0), 'game');
  points(s, 0, 3);
  assert.equal(s.call, 'Satzball');
  assert.equal(s.point(0), 'set');
  assert.deepEqual(s.history, [[7, 5]]);
  assert.deepEqual(s.games, [0, 0]);
  assert.equal(s.server, 0);
});

test('Tiebreak mit Verlängerung und wechselnden Aufschlägen', () => {
  const s = new TennisScore();
  startTie(s);
  const servers = [0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0];
  for (let n = 0; n < 14; n++) {
    assert.equal(s.server, servers[n]);
    assert.equal(s.fault(), 'fault');
    assert.equal(s.server, servers[n]);
    assert.equal(s.point(n % 2), 'point');
  }
  assert.deepEqual(s.labels, ['7', '7']);
  assert.equal(s.call, 'Tiebreak');
  assert.equal(s.server, servers[14]);
  s.point(1);
  assert.equal(s.call, 'Satzball');
  assert.equal(s.server, servers[15]);
  assert.equal(s.point(1), 'set');
  assert.deepEqual(s.history, [[6, 7]]);
  assert.equal(s.server, 1);
  assert.equal(s.tiebreak, false);
});

test('Erster Rückschläger des Tiebreaks eröffnet auch nach einem 7:0 den Folgesatz', () => {
  const s = new TennisScore();
  games(s, 1, 1);
  games(s, 0, 6);
  assert.equal(s.server, 1);
  startTie(s);
  assert.equal(s.server, 1);
  assert.equal(points(s, 1, 7), 'set');
  assert.equal(s.server, 0);
  assert.deepEqual(s.sets, [1, 1]);
  assert.deepEqual(s.history, [[6, 1], [6, 7]]);
  startTie(s);
  points(s, 0, 6);
  assert.equal(s.call, 'Matchball');
  assert.equal(s.point(0), 'match');
  assert.equal(s.winner, 0);
  assert.deepEqual(s.history, [[6, 1], [6, 7], [7, 6]]);
});

test('Doppelfehler bei Matchball beendet das Match und sperrt weitere Eingaben', () => {
  const s = new TennisScore();
  games(s, 1, 6);
  games(s, 0);
  games(s, 1, 5);
  points(s, 1, 3);
  assert.equal(s.server, 0);
  assert.equal(s.call, 'Matchball');
  assert.equal(s.fault(), 'fault');
  assert.equal(s.fault(), 'match');
  assert.equal(s.winner, 1);
  assert.deepEqual(s.sets, [0, 2]);
  assert.deepEqual(s.history, [[0, 6], [1, 6]]);
  const final = JSON.stringify(s);
  assert.equal(s.point(0), 'match');
  assert.equal(s.fault(), 'match');
  assert.equal(JSON.stringify(s), final);
});
