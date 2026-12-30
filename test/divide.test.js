import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/divide.js';

test('divide', () => {
  assert.equal(run(['7', '2']), '3.5');
});

test('divide rejects bad input', () => {
  assert.throws(() => run(['1', '0']));
  assert.throws(() => run(['1']));
});
