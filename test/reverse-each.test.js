import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/reverse-each.js';

test('reverse-each', () => {
  assert.equal(run(['hello', 'big', 'world']), 'olleh gib dlrow');
});
