import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cpf.js';

test('cpf', () => {
  assert.equal(run(['529.982.247-25']), 'valid');
  assert.equal(run(['529.982.247-24']), 'invalid');
});

test('cpf rejects bad input', () => {
  assert.throws(() => run(['123']));
});
