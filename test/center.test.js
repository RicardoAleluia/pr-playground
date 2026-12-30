import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/center.js';

test('center', () => {
  assert.equal(run(['9', 'abc']), '   abc');
  assert.equal(run(['2', 'abc']), 'abc');
});

test('center rejects bad input', () => {
  assert.throws(() => run(['x', 'abc']));
});
