import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ord.js';

test('ord', () => {
  assert.equal(run(['Aé']), 'U+0041 U+00E9');
});
