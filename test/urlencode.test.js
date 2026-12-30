import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/urlencode.js';

test('urlencode', () => {
  assert.equal(run(['a b&c']), 'a%20b%26c');
});
