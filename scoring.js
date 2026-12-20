// Optional modern singles scoring, independent of the historical circuitry.
// ITF Rules of Tennis, rules 5–7 and 24. A match is best of three tie-break sets.
(() => {
  'use strict';
  const POINTS = ['0', '15', '30', '40'];
  const won = (own, other, target) => own >= target && own - other >= 2;

  class TennisScore {
    constructor() {
      this.server = 0;
      this.attempt = 1;
      this.games = [0, 0];
      this.sets = [0, 0];
      this.history = [];
      this.winner = null;
      this._points = [0, 0];
      this._firstTieServer = null;
    }

    get tiebreak() {
      return this.games[0] === 6 && this.games[1] === 6;
    }

    get labels() {
      const [a, b] = this._points;
      if (this.tiebreak) return [String(a), String(b)];
      if (a < 3 || b < 3) return [POINTS[a], POINTS[b]];
      if (a === b) return ['40', '40'];
      return a > b ? ['V', '–'] : ['–', 'V'];
    }

    get call() {
      if (this.winner !== null) return 'Match · ' + (this.winner + 1);
      const [a, b] = this._points;
      const lead = a > b ? 0 : 1, other = 1 - lead;
      const nextWins = won(this._points[lead] + 1, this._points[other], this.tiebreak ? 7 : 4);
      if (nextWins && (this.tiebreak || won(this.games[lead] + 1, this.games[other], 6)))
        return this.sets[lead] === 1 ? 'Matchball' : 'Satzball';
      if (this.tiebreak) return 'Tiebreak';
      if (a >= 3 && b >= 3) return a === b ? 'Einstand' : 'Vorteil · ' + (lead + 1);
      if (nextWins && lead !== this.server) return 'Breakball';
      return '';
    }

    fault() {
      if (this.winner !== null) return 'match';
      if (this.attempt === 2) return this.point(1 - this.server);
      this.attempt = 2;
      return 'fault';
    }

    point(side) {
      if (this.winner !== null) return 'match';
      if (side !== 0 && side !== 1) throw new RangeError('Ungültige Spielerseite');
      this.attempt = 1;
      const other = 1 - side, tie = this.tiebreak;
      this._points[side]++;
      if (!won(this._points[side], this._points[other], tie ? 7 : 4)) {
        // First server has one point, then each serves two points in turn.
        if (tie && (this._points[0] + this._points[1]) % 2 === 1)
          this.server = 1 - this.server;
        return 'point';
      }

      this._points = [0, 0];
      this.games[side]++;
      // The first receiver in the tie-break opens the next set, regardless
      // of the final score or who served the last tie-break point.
      this.server = 1 - (tie ? this._firstTieServer : this.server);
      if (this.tiebreak) this._firstTieServer = this.server;
      if (!tie && !won(this.games[side], this.games[other], 6)) return 'game';

      this.history.push(this.games);
      this.games = [0, 0];
      this._firstTieServer = null;
      this.sets[side]++;
      if (this.sets[side] < 2) return 'set';
      this.winner = side;
      return 'match';
    }
  }

  if (typeof window !== 'undefined') window.TennisScore = TennisScore;
  if (typeof module !== 'undefined' && module.exports) module.exports = TennisScore;
})();
