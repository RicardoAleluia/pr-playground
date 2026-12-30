import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/iqr.js';

test('iqr', () => {
  assert.equal(run(['1', '2', '3', '4', '5']), '2');
});

test('iqr rejects bad input', () => {
  assert.throws(() => run(['a']));
});
