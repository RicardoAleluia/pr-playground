import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/next-pow2.js';

test('next-pow2', () => {
  assert.equal(run(['1000']), '1024');
  assert.equal(run(['64']), '64');
});

test('next-pow2 rejects bad input', () => {
  assert.throws(() => run(['0']));
});
