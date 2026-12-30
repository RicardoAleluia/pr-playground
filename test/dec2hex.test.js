import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/dec2hex.js';

test('dec2hex', () => {
  assert.equal(run(['255']), 'ff');
});

test('dec2hex rejects bad input', () => {
  assert.throws(() => run(['1.5']));
});
