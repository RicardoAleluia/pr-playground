import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/isogram.js';

test('isogram', () => {
  assert.equal(run(['background']), 'yes');
  assert.equal(run(['hello']), 'no');
});
