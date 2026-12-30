import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/show-hidden.js';

test('show-hidden', () => {
  assert.equal(run(['a b\tc\u200b']), 'a·b→c<U+200B>');
});
