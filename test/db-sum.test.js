import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/db-sum.js';

test('db-sum', () => {
  assert.equal(run(['60', '60']), '63.01');
});

test('db-sum rejects bad input', () => {
  assert.throws(() => run(['a']));
});
