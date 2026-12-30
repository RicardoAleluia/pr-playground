import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/vector-angle.js';

test('vector-angle', () => {
  assert.equal(run(['1,0', '0,1']), '90');
  assert.equal(run(['1,0', '1,1']), '45');
});

test('vector-angle rejects bad input', () => {
  assert.throws(() => run(['1,2', '1']));
});
