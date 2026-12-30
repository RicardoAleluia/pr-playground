import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/running-sum.js';

test('running-sum', () => {
  assert.equal(run(['1', '2', '3', '4']), '1 3 6 10');
});

test('running-sum rejects bad input', () => {
  assert.throws(() => run(['a']));
});
