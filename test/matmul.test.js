import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/matmul.js';

test('matmul', () => {
  assert.equal(run(['1,2;3,4', '5,6;7,8']), '19,22;43,50');
});

test('matmul rejects bad input', () => {
  assert.throws(() => run(['1,2', '1,2']));
  assert.throws(() => run(['1,2']));
});
