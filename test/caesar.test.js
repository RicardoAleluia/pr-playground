import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/caesar.js';

test('caesar', () => {
  assert.equal(run(['3', 'xyz', 'Abc']), 'abc Def');
  assert.equal(run(['-3', 'abc']), 'xyz');
});

test('caesar rejects bad input', () => {
  assert.throws(() => run(['x', 'abc']));
});
