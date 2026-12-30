import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/nospace.js';

test('nospace', () => {
  assert.equal(run(['a', 'b', ' c d']), 'abcd');
});
