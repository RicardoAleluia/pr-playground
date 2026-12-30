import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/nif-type.js';

test('nif-type', () => {
  assert.equal(run(['501234567']), 'company');
  assert.equal(run(['212345678']), 'person');
});

test('nif-type rejects bad input', () => {
  assert.throws(() => run(['12']));
});
