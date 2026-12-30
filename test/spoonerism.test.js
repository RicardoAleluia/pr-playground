import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/spoonerism.js';

test('spoonerism', () => {
  assert.equal(run(['crushing', 'blow']), 'blushing crow');
});

test('spoonerism rejects bad input', () => {
  assert.throws(() => run(['hello']));
});
