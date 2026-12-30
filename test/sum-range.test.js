import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sum-range.js';

test('sum-range', () => {
  assert.equal(run(['1', '100']), '5050');
  assert.equal(run(['-2', '5']), '12');
});

test('sum-range rejects bad input', () => {
  assert.throws(() => run(['1']));
});
