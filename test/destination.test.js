import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/destination.js';

test('destination', () => {
  assert.equal(run(['0,0', '90', '111.19493']), '0,1');
});

test('destination rejects bad input', () => {
  assert.throws(() => run(['0,0', '90']));
});
