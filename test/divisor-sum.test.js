import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/divisor-sum.js';

test('divisor-sum', () => {
  assert.equal(run(['12']), '28');
  assert.equal(run(['1']), '1');
});

test('divisor-sum rejects bad input', () => {
  assert.throws(() => run(['0']));
});
