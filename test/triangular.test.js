import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/triangular.js';

test('triangular', () => {
  assert.equal(run(['5']), '1 3 6 10 15');
});

test('triangular rejects bad input', () => {
  assert.throws(() => run(['0']));
});
