import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/lower.js';

test('lower', () => {
  assert.equal(run(['Hello', 'WORLD']), 'hello world');
});
