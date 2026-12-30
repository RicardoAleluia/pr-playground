import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/half-life.js';

test('half-life', () => {
  assert.equal(run(['100', '5', '10']), '25');
});

test('half-life rejects bad input', () => {
  assert.throws(() => run(['100', '5']));
});
