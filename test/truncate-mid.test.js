import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/truncate-mid.js';

test('truncate-mid', () => {
  assert.equal(run(['7', 'abcdefghij']), 'abc…hij');
  assert.equal(run(['20', 'short']), 'short');
});

test('truncate-mid rejects bad input', () => {
  assert.throws(() => run(['0', 'abc']));
});
