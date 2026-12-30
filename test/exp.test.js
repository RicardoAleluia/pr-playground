import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/exp.js';

test('exp', () => {
  assert.equal(run(['0']), '1');
  assert.equal(run(['1']), '2.718281828');
});

test('exp rejects bad input', () => {
  assert.throws(() => run(['a']));
});
