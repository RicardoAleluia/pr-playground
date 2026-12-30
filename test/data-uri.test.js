import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/data-uri.js';

test('data-uri', () => {
  assert.equal(run(['text/plain', 'hello']), 'data:text/plain;base64,aGVsbG8=');
});

test('data-uri rejects bad input', () => {
  assert.throws(() => run(['hello']));
});
