import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/isbn10.js';

test('isbn10', () => {
  assert.equal(run(['0-306-40615-2']), 'valid');
  assert.equal(run(['0-306-40615-3']), 'invalid');
});

test('isbn10 rejects bad input', () => {
  assert.throws(() => run(['123']));
});
