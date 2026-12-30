import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/spaces.js';

test('spaces', () => {
  assert.equal(run(['a', 'b', 'c d']), '3');
});
