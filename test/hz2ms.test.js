import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hz2ms.js';

test('hz2ms', () => {
  assert.equal(run(['50']), '20');
});

test('hz2ms rejects bad input', () => {
  assert.throws(() => run(['0']));
});
