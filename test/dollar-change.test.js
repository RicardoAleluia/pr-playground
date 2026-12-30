import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/dollar-change.js';

test('dollar-change', () => {
  assert.equal(run(['6.40']), '1 x $5\n1 x $1\n1 x 25c\n1 x 10c\n1 x 5c');
});

test('dollar-change rejects bad input', () => {
  assert.throws(() => run(['0']));
});
