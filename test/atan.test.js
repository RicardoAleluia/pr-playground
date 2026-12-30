import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/atan.js';

test('atan', () => {
  assert.equal(run(['1']), '45');
});

test('atan rejects bad input', () => {
  assert.throws(() => run(['a']));
});
