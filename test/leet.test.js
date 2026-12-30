import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/leet.js';

test('leet', () => {
  assert.equal(run(['Leet', 'toast']), 'L337 70457');
});
