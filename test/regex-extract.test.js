import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/regex-extract.js';

test('regex-extract', () => {
  assert.equal(run(['\\d+', 'a1', 'b22']), '1\n22');
  assert.equal(run(['x', 'abc']), 'none');
});

test('regex-extract rejects bad input', () => {
  assert.throws(() => run(['(', 'abc']));
});
