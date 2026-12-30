import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cartesian-xy.js';

test('cartesian-xy', () => {
  assert.equal(run(['2', '90']), '0,2');
  assert.equal(run(['2', '30']), '1.7321,1');
});

test('cartesian-xy rejects bad input', () => {
  assert.throws(() => run(['2']));
});
