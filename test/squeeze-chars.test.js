import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/squeeze-chars.js';

test('squeeze-chars', () => {
  assert.equal(run(['heeellooo']), 'helo');
});
