import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/unbin.js';

test('unbin', () => {
  assert.equal(run(['1010']), '10');
});

test('unbin rejects bad input', () => {
  assert.throws(() => run(['102']));
});
