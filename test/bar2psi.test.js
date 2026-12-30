import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bar2psi.js';

test('bar2psi', () => {
  assert.equal(run(['1']), '14.5038');
});

test('bar2psi rejects bad input', () => {
  assert.throws(() => run(['a']));
});
