import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/dni.js';

test('dni', () => {
  assert.equal(run(['12345678']), 'Z');
  assert.equal(run(['X1234567']), 'L');
});

test('dni rejects bad input', () => {
  assert.throws(() => run(['123']));
});
