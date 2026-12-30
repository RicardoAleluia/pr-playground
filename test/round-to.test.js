import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/round-to.js';

test('round-to', () => {
  assert.equal(run(['5', '12']), '10');
  assert.equal(run(['0.05', '1.03']), '1.05');
});

test('round-to rejects bad input', () => {
  assert.throws(() => run(['0', '5']));
});
