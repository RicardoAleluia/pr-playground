import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/farey.js';

test('farey', () => {
  assert.equal(run(['3']), '0/1 1/3 1/2 2/3 1/1');
});

test('farey rejects bad input', () => {
  assert.throws(() => run(['0']));
});
