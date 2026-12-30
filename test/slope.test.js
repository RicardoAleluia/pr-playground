import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/slope.js';

test('slope', () => {
  assert.equal(run(['0,0', '2,4']), '2');
  assert.equal(run(['1,0', '1,5']), 'vertical');
});

test('slope rejects bad input', () => {
  assert.throws(() => run(['0,0']));
});
