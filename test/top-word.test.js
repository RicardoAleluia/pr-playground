import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/top-word.js';

test('top-word', () => {
  assert.equal(run(['red', 'blue', 'Red', 'green']), 'red');
});

test('top-word rejects bad input', () => {
  assert.throws(() => run([]));
});
