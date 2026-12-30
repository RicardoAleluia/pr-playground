import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/f1-score.js';

test('f1-score', () => {
  assert.equal(run(['8', '2', '8']), 'precision: 0.8000\nrecall: 0.5000\nf1: 0.6154');
});

test('f1-score rejects bad input', () => {
  assert.throws(() => run(['0', '1', '1']));
});
