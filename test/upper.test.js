import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/upper.js';

test('upper', () => {
  assert.equal(run(['hello', 'world']), 'HELLO WORLD');
});
