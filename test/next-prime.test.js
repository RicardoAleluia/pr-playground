import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/next-prime.js';

test('next-prime', () => {
  assert.equal(run(['14']), '17');
  assert.equal(run(['0']), '2');
});

test('next-prime rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
