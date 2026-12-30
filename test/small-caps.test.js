import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/small-caps.js';

test('small-caps', () => {
  assert.equal(run(['Hello']), 'Hᴇʟʟᴏ');
});
