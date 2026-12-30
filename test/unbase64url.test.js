import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/unbase64url.js';

test('unbase64url', () => {
  assert.equal(run(['YT8-Yg']), 'a?>b');
});

test('unbase64url rejects bad input', () => {
  assert.throws(() => run(['a+b']));
});
