import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialXOState,
  playAgainXO,
  playXOMove,
  resetScoresXO,
} from './xoGameLogic';

test('Nasken XO Café Challenge detects win, prevents overwriting, and preserves scores on Play Again', () => {
  let game = createInitialXOState();
  game = playXOMove(game, 0); // P1
  game = playXOMove(game, 3); // P2
  game = playXOMove(game, 1); // P1
  game = playXOMove(game, 4); // P2

  // Attempting to overwrite cell 0 should have no effect
  const unchanged = playXOMove(game, 0);
  assert.equal(unchanged.currentTurn, 'P1');
  assert.equal(unchanged.board[0], 'P1');

  game = playXOMove(game, 2); // P1 wins top row [0, 1, 2]
  assert.equal(game.winner, 'P1');
  assert.deepEqual(game.winningLine, [0, 1, 2]);
  assert.equal(game.scores.P1, 1);
  assert.equal(game.scores.P2, 0);

  const nextRound = playAgainXO(game);
  assert.equal(nextRound.winner, null);
  assert.ok(nextRound.board.every((c) => c === null));
  assert.equal(nextRound.scores.P1, 1);

  const reset = resetScoresXO();
  assert.equal(reset.scores.P1, 0);
  assert.equal(reset.scores.P2, 0);
});

test('Nasken XO Café Challenge detects draw', () => {
  let game = createInitialXOState();
  // P1: 0, 2, 3, 7, 6? Let's play exact draw sequence: 0(P1),1(P2),2(P1),4(P2),3(P1),5(P2),7(P1),6(P2),8(P1)
  const moves = [0, 1, 2, 4, 3, 5, 7, 6, 8];
  for (const m of moves) {
    game = playXOMove(game, m);
  }
  assert.equal(game.winner, 'DRAW');
  assert.equal(game.scores.P1, 0);
  assert.equal(game.scores.P2, 0);
});
