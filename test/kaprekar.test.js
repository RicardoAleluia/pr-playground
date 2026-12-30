import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/kaprekar.js';

test('kaprekar', () => {
  assert.equal(run(['3524']), '3524 3087 8352 6174');
});

test('kaprekar rejects bad input', () => {
  assert.throws(() => run(['1111']));
});
