import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/derivative.js';

test('derivative', () => {
  assert.equal(run(['3', '2', '5']), '6 2');
  assert.equal(run(['7']), '0');
});

test('derivative rejects bad input', () => {
  assert.throws(() => run(['a']));
});
