import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/scale-recipe.js';

test('scale-recipe', () => {
  assert.equal(run(['4', '6', '200', '3']), '300 4.5');
});

test('scale-recipe rejects bad input', () => {
  assert.throws(() => run(['4', '6']));
});
