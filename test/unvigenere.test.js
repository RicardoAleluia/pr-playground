import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/unvigenere.js';

test('unvigenere', () => {
  assert.equal(run(['LEMON', 'LXFOPVEFRNHR']), 'ATTACKATDAWN');
});

test('unvigenere rejects bad input', () => {
  assert.throws(() => run(['123', 'abc']));
});
