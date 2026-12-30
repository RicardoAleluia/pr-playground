import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sign.js';

test('sign', () => {
  assert.equal(run(['-8']), '-1');
  assert.equal(run(['0']), '0');
});

test('sign rejects bad input', () => {
  assert.throws(() => run(['a']));
});
