import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/affine.js';

test('affine', () => {
  assert.equal(run(['5', '8', 'AFFINE', 'CIPHER']), 'IHHWVC SWFRCP');
});

test('affine rejects bad input', () => {
  assert.throws(() => run(['2', '8', 'abc']));
});
