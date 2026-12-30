import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sort.js';

test('sort', () => {
  assert.equal(run(['pear', 'apple', 'fig']), 'apple fig pear');
});
