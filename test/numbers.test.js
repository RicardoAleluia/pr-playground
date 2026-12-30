import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/numbers.js';

test('numbers', () => {
  assert.equal(run(['3 eggs, 2.5 cups at -4C']), '3 2.5 -4');
  assert.equal(run(['nothing', 'here']), 'none');
});
