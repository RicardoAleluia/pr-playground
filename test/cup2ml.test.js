import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cup2ml.js';

test('cup2ml', () => {
  assert.equal(run(['2']), '473.1765');
});

test('cup2ml rejects bad input', () => {
  assert.throws(() => run(['a']));
});
