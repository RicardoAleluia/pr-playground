import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/truncate.js';

test('truncate', () => {
  assert.equal(run(['5', 'abcdefgh']), 'abcd…');
  assert.equal(run(['5', 'abc']), 'abc');
});

test('truncate rejects bad input', () => {
  assert.throws(() => run(['0', 'abc']));
});
