import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-collinear.js';

test('is-collinear', () => {
  assert.equal(run(['0,0', '1,1', '2,2']), 'yes');
  assert.equal(run(['0,0', '1,1', '2,3']), 'no');
});

test('is-collinear rejects bad input', () => {
  assert.throws(() => run(['0,0', '1,1']));
});
