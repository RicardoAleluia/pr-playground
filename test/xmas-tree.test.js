import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/xmas-tree.js';

test('xmas-tree', () => {
  assert.equal(run(['3']), '  *\n ***\n*****\n  |');
});

test('xmas-tree rejects bad input', () => {
  assert.throws(() => run(['0']));
});
