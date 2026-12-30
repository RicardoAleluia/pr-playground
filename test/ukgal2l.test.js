import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ukgal2l.js';

test('ukgal2l', () => {
  assert.equal(run(['10']), '45.4609');
});

test('ukgal2l rejects bad input', () => {
  assert.throws(() => run(['a']));
});
