import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/padovan.js';

test('padovan', () => {
  assert.equal(run(['9']), '1 1 1 2 2 3 4 5 7');
});

test('padovan rejects bad input', () => {
  assert.throws(() => run(['0']));
});
