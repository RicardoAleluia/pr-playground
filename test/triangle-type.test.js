import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/triangle-type.js';

test('triangle-type', () => {
  assert.equal(run(['3', '4', '5']), 'scalene, right');
  assert.equal(run(['2', '2', '2']), 'equilateral, acute');
  assert.equal(run(['2', '2', '3']), 'isosceles, obtuse');
});

test('triangle-type rejects bad input', () => {
  assert.throws(() => run(['1', '2', '9']));
});
