import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/reading-time.js';

test('reading-time', () => {
  assert.equal(run(['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']), '0m 3s');
});
