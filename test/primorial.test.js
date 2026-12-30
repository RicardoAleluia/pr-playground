import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/primorial.js';

test('primorial', () => {
  assert.equal(run(['10']), '210');
});

test('primorial rejects bad input', () => {
  assert.throws(() => run(['0']));
});
