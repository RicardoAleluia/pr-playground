import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/goldbach.js';

test('goldbach', () => {
  assert.equal(run(['28']), '5 + 23');
  assert.equal(run(['4']), '2 + 2');
});

test('goldbach rejects bad input', () => {
  assert.throws(() => run(['7']));
});
