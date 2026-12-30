import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/quadratic.js';

test('quadratic', () => {
  assert.equal(run(['1', '-5', '6']), '2 3');
  assert.equal(run(['1', '2', '1']), '-1');
  assert.equal(run(['1', '0', '1']), 'no real roots');
});

test('quadratic rejects bad input', () => {
  assert.throws(() => run(['0', '1', '2']));
});
