import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/isbn13.js';

test('isbn13', () => {
  assert.equal(run(['978-0-306-40615-7']), 'valid');
  assert.equal(run(['978-0-306-40615-8']), 'invalid');
});

test('isbn13 rejects bad input', () => {
  assert.throws(() => run(['123']));
});
