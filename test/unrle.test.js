import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/unrle.js';

test('unrle', () => {
  assert.equal(run(['3a1b2c']), 'aaabcc');
});
