import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/isbn10to13.js';

test('isbn10to13', () => {
  assert.equal(run(['0-306-40615-2']), '9780306406157');
});

test('isbn10to13 rejects bad input', () => {
  assert.throws(() => run(['123']));
});
