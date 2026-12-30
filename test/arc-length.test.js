import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/arc-length.js';

test('arc-length', () => {
  assert.equal(run(['1', '180']), '3.1416');
});

test('arc-length rejects bad input', () => {
  assert.throws(() => run(['1', '400']));
});
