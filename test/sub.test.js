import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sub.js';

test('sub', () => {
  assert.equal(run(['10', '3', '2']), '5');
  assert.equal(run(['0.3', '0.1']), '0.2');
});

test('sub rejects bad input', () => {
  assert.throws(() => run(['a']));
});
