import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/c2k.js';

test('c2k', () => {
  assert.equal(run(['25']), '298.15');
});

test('c2k rejects bad input', () => {
  assert.throws(() => run(['x']));
});
