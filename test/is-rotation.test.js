import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-rotation.js';

test('is-rotation', () => {
  assert.equal(run(['waterbottle', 'erbottlewat']), 'yes');
  assert.equal(run(['abc', 'acb']), 'no');
});

test('is-rotation rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
