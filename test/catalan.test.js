import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/catalan.js';

test('catalan', () => {
  assert.equal(run(['6']), '1 1 2 5 14 42');
});

test('catalan rejects bad input', () => {
  assert.throws(() => run(['0']));
});
