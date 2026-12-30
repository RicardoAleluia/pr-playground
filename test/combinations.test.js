import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/combinations.js';

test('combinations', () => {
  assert.equal(run(['2', 'a', 'b', 'c']), 'a b\na c\nb c');
});

test('combinations rejects bad input', () => {
  assert.throws(() => run(['3', 'a', 'b']));
});
