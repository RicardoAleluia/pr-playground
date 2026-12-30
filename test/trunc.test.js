import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/trunc.js';

test('trunc', () => {
  assert.equal(run(['-1.9']), '-1');
});

test('trunc rejects bad input', () => {
  assert.throws(() => run(['a']));
});
