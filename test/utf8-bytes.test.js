import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/utf8-bytes.js';

test('utf8-bytes', () => {
  assert.equal(run(['aé€']), 'a: 61\né: c3 a9\n€: e2 82 ac');
});
