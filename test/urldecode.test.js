import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/urldecode.js';

test('urldecode', () => {
  assert.equal(run(['a%20b%26c']), 'a b&c');
});

test('urldecode rejects bad input', () => {
  assert.throws(() => run(['%']));
});
