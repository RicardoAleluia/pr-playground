import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/drop.js';

test('drop', () => {
  assert.equal(run(['2', 'one', 'two', 'three', 'four']), 'three four');
});

test('drop rejects bad input', () => {
  assert.throws(() => run(['x', 'one']));
});
