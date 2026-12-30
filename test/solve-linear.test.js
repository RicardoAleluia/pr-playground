import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/solve-linear.js';

test('solve-linear', () => {
  assert.equal(run(['2', '3', '11']), '4');
});

test('solve-linear rejects bad input', () => {
  assert.throws(() => run(['0', '1', '2']));
});
