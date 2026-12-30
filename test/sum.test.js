import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sum.js';

test('sum', () => {
  assert.equal(run(['1', '2', '3.5']), '6.5');
});

test('sum rejects bad input', () => {
  assert.throws(() => run(['a']));
});
