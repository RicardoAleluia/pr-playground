import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sample-var.js';

test('sample-var', () => {
  assert.equal(run(['1', '2', '3', '4', '5']), '2.5');
});

test('sample-var rejects bad input', () => {
  assert.throws(() => run(['1']));
});
