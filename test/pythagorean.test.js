import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/pythagorean.js';

test('pythagorean', () => {
  assert.equal(run(['13']), '3 4 5\n6 8 10\n5 12 13');
  assert.equal(run(['4']), 'none');
});

test('pythagorean rejects bad input', () => {
  assert.throws(() => run(['0']));
});
