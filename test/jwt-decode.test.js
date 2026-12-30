import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/jwt-decode.js';

test('jwt-decode', () => {
  assert.equal(run(['eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIn0.x']), '{"alg":"HS256"}\n{"sub":"1"}');
});

test('jwt-decode rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
