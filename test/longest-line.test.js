import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/longest-line.js';

test('longest-line', () => {
  assert.equal(run(['ab\nabcd\nabc']), 'abcd');
});
