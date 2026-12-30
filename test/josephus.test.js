import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/josephus.js';

test('josephus', () => {
  assert.equal(run(['41', '3']), '31');
  assert.equal(run(['7', '2']), '7');
});

test('josephus rejects bad input', () => {
  assert.throws(() => run(['5']));
});
