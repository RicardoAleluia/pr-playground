import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/digit-count.js';

test('digit-count', () => {
  assert.equal(run(['20262']), '0: 1\n2: 3\n6: 1');
});

test('digit-count rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
