import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/clamp.js';

test('clamp', () => {
  assert.equal(run(['0', '10', '15']), '10');
  assert.equal(run(['0', '10', '-5']), '0');
});

test('clamp rejects bad input', () => {
  assert.throws(() => run(['10', '0', '5']));
});
