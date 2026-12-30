import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rotate-point.js';

test('rotate-point', () => {
  assert.equal(run(['1,0', '90']), '0,1');
});

test('rotate-point rejects bad input', () => {
  assert.throws(() => run(['1', '90']));
});
