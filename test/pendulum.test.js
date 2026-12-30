import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/pendulum.js';

test('pendulum', () => {
  assert.equal(run(['1']), '2.00641');
});

test('pendulum rejects bad input', () => {
  assert.throws(() => run(['0']));
});
