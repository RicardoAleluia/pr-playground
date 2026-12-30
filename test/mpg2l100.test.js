import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mpg2l100.js';

test('mpg2l100', () => {
  assert.equal(run(['30']), '7.84');
});

test('mpg2l100 rejects bad input', () => {
  assert.throws(() => run(['0']));
});
