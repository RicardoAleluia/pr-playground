import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/heart.js';

test('heart', () => {
  assert.equal(run([]), ' **   **\n**** ****\n*********\n *******\n  *****\n   ***\n    *');
});
