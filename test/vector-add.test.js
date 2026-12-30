import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/vector-add.js';

test('vector-add', () => {
  assert.equal(run(['1,2', '3,4']), '4,6');
});

test('vector-add rejects bad input', () => {
  assert.throws(() => run(['1,2', '3']));
});
