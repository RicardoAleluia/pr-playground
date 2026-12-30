import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/logit.js';

test('logit', () => {
  assert.equal(run(['0.5']), '0');
  assert.equal(run(['0.9']), '2.1972');
});

test('logit rejects bad input', () => {
  assert.throws(() => run(['1']));
});
