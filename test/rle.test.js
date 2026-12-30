import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rle.js';

test('rle', () => {
  assert.equal(run(['aaabcc']), '3a1b2c');
});
