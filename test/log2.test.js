import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/log2.js';

test('log2', () => {
  assert.equal(run(['1024']), '10');
});

test('log2 rejects bad input', () => {
  assert.throws(() => run(['0']));
});
