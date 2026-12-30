import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/between.js';

test('between', () => {
  assert.equal(run(['[', ']', 'a [b] c [d]']), 'b\nd');
  assert.equal(run(['[', ']', 'abc']), 'none');
});

test('between rejects bad input', () => {
  assert.throws(() => run(['[']));
});
