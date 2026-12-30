import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/after.js';

test('after', () => {
  assert.equal(run(['@', 'ana@home']), 'home');
});

test('after rejects bad input', () => {
  assert.throws(() => run([]));
});
