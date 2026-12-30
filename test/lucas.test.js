import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/lucas.js';

test('lucas', () => {
  assert.equal(run(['6']), '2 1 3 4 7 11');
});

test('lucas rejects bad input', () => {
  assert.throws(() => run(['0']));
});
