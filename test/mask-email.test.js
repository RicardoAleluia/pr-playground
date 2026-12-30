import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mask-email.js';

test('mask-email', () => {
  assert.equal(run(['alice@example.com']), 'a****@example.com');
});

test('mask-email rejects bad input', () => {
  assert.throws(() => run(['alice']));
});
