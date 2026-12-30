import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/narayana.js';

test('narayana', () => {
  assert.equal(run(['8']), '1 1 1 2 3 4 6 9');
});

test('narayana rejects bad input', () => {
  assert.throws(() => run(['0']));
});
