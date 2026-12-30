import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/entropy.js';

test('entropy', () => {
  assert.equal(run(['aabb']), '1');
  assert.equal(run(['abcd']), '2');
});

test('entropy rejects bad input', () => {
  assert.throws(() => run([]));
});
