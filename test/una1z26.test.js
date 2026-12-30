import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/una1z26.js';

test('una1z26', () => {
  assert.equal(run(['8-9', '2-15-2']), 'hi bob');
});

test('una1z26 rejects bad input', () => {
  assert.throws(() => run(['27']));
});
