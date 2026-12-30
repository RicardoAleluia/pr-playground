import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/longest-inc.js';

test('longest-inc', () => {
  assert.equal(run(['10', '9', '2', '5', '3', '7', '101', '18']), '2 5 7 101');
});

test('longest-inc rejects bad input', () => {
  assert.throws(() => run(['a']));
});
