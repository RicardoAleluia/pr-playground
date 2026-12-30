import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/radical.js';

test('radical', () => {
  assert.equal(run(['504']), '42');
  assert.equal(run(['1']), '1');
});

test('radical rejects bad input', () => {
  assert.throws(() => run(['0']));
});
