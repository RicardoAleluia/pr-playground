import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/tictactoe.js';

test('tictactoe', () => {
  assert.equal(run(['XXXOO....']), 'X wins');
  assert.equal(run(['XOXXOOOXX']), 'draw');
  assert.equal(run(['.........']), 'in progress');
});

test('tictactoe rejects bad input', () => {
  assert.throws(() => run(['XO']));
});
