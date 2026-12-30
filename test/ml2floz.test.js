import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ml2floz.js';

test('ml2floz', () => {
  assert.equal(run(['500']), '16.907');
});

test('ml2floz rejects bad input', () => {
  assert.throws(() => run(['a']));
});
