import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/password-bits.js';

test('password-bits', () => {
  assert.equal(run(['aaaaaaaa']), '38 bits, weak');
  assert.equal(run(['Abcdef12']), '48 bits, fair');
  assert.equal(run(['correct-horse-battery']), '124 bits, strong');
});

test('password-bits rejects bad input', () => {
  assert.throws(() => run([]));
});
