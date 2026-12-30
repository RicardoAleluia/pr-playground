import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cnpj.js';

test('cnpj', () => {
  assert.equal(run(['11.222.333/0001-81']), 'valid');
  assert.equal(run(['11.222.333/0001-82']), 'invalid');
});

test('cnpj rejects bad input', () => {
  assert.throws(() => run(['123']));
});
