import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/title.js';

test('title', () => {
  assert.equal(run(['hello', 'WORLD']), 'Hello World');
});
