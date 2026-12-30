import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/square-pyramid.js';

test('square-pyramid', () => {
  assert.equal(run(['5']), '1 5 14 30 55');
});

test('square-pyramid rejects bad input', () => {
  assert.throws(() => run(['0']));
});
