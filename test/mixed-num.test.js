import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mixed-num.js';

test('mixed-num', () => {
  assert.equal(run(['7/3']), '2 1/3');
  assert.equal(run(['6/3']), '2');
  assert.equal(run(['2/4']), '1/2');
});

test('mixed-num rejects bad input', () => {
  assert.throws(() => run(['1/0']));
});
