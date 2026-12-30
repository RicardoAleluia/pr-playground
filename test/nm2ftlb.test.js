import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/nm2ftlb.js';

test('nm2ftlb', () => {
  assert.equal(run(['100']), '73.7562');
});

test('nm2ftlb rejects bad input', () => {
  assert.throws(() => run(['a']));
});
