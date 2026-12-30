import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cuft2l.js';

test('cuft2l', () => {
  assert.equal(run(['1']), '28.3168');
});

test('cuft2l rejects bad input', () => {
  assert.throws(() => run(['a']));
});
