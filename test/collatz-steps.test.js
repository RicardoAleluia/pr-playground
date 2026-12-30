import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/collatz-steps.js';

test('collatz-steps', () => {
  assert.equal(run(['27']), '111');
  assert.equal(run(['1']), '0');
});

test('collatz-steps rejects bad input', () => {
  assert.throws(() => run(['0']));
});
