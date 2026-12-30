import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-harshad.js';

test('is-harshad', () => {
  assert.equal(run(['18']), 'yes');
  assert.equal(run(['19']), 'no');
});

test('is-harshad rejects bad input', () => {
  assert.throws(() => run(['0']));
});
