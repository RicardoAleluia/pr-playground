import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rgb2hex.js';

test('rgb2hex', () => {
  assert.equal(run(['255', '136', '0']), '#ff8800');
});

test('rgb2hex rejects bad input', () => {
  assert.throws(() => run(['256', '0', '0']));
});
