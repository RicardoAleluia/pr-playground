import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/range.js';

test('range', () => {
  assert.equal(run(['1', '5']), '1 2 3 4 5');
  assert.equal(run(['10', '0', '5']), '10 5 0');
});

test('range rejects bad input', () => {
  assert.throws(() => run(['1']));
  assert.throws(() => run(['1', '5', '0']));
});
