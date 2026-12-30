import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/swapcase.js';

test('swapcase', () => {
  assert.equal(run(['Hello']), 'hELLO');
});
