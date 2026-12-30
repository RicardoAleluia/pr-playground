import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/damerau.js';

test('damerau', () => {
  assert.equal(run(['form', 'from']), '1');
  assert.equal(run(['kitten', 'sitting']), '3');
});

test('damerau rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
