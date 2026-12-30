import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/variance.js';

test('variance', () => {
  assert.equal(run(['2', '4', '4', '4', '5', '5', '7', '9']), '4');
});

test('variance rejects bad input', () => {
  assert.throws(() => run(['a']));
});
