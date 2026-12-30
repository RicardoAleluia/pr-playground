import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/vertical.js';

test('vertical', () => {
  assert.equal(run(['abc']), 'a\nb\nc');
});
