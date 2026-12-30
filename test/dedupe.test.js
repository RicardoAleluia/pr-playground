import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/dedupe.js';

test('dedupe', () => {
  assert.equal(run(['a', 'b', 'a', 'c']), 'a b c');
});
