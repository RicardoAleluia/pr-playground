import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/only-letters.js';

test('only-letters', () => {
  assert.equal(run(['a1 b2-ç3']), 'abç');
});
