import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hypot.js';

test('hypot', () => {
  assert.equal(run(['3', '4']), '5');
});

test('hypot rejects bad input', () => {
  assert.throws(() => run(['a']));
});
