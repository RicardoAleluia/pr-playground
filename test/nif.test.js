import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/nif.js';

test('nif', () => {
  assert.equal(run(['123456789']), 'valid');
  assert.equal(run(['123456780']), 'invalid');
});

test('nif rejects bad input', () => {
  assert.throws(() => run(['123']));
});
