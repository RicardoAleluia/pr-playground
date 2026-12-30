import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/gpa.js';

test('gpa', () => {
  assert.equal(run(['A', 'B+', 'B']), '3.43');
});

test('gpa rejects bad input', () => {
  assert.throws(() => run(['Z']));
});
