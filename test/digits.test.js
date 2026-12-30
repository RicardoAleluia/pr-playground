import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/digits.js';

test('digits', () => {
  assert.equal(run(['a1b22']), '3');
});
