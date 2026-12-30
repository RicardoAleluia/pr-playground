import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/vigenere.js';

test('vigenere', () => {
  assert.equal(run(['LEMON', 'ATTACKATDAWN']), 'LXFOPVEFRNHR');
});

test('vigenere rejects bad input', () => {
  assert.throws(() => run(['123', 'abc']));
});
