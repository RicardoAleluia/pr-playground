import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/van-eck.js';

test('van-eck', () => {
  assert.equal(run(['10']), '0 0 1 0 2 0 2 2 1 6');
});

test('van-eck rejects bad input', () => {
  assert.throws(() => run(['0']));
});
