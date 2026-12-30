import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bayes.js';

test('bayes', () => {
  assert.equal(run(['0.01', '0.99', '0.05']), '0.1667');
});

test('bayes rejects bad input', () => {
  assert.throws(() => run(['0.01', '0.99']));
  assert.throws(() => run(['0', '1', '0']));
});
