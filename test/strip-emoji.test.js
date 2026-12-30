import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/strip-emoji.js';

test('strip-emoji', () => {
  assert.equal(run(['ship 🚀 it 👍🏽']), 'ship it');
});
