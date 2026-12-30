import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/strip-digits.js';

test('strip-digits', () => {
  assert.equal(run(['a1b22c']), 'abc');
});
