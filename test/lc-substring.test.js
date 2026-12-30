import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/lc-substring.js';

test('lc-substring', () => {
  assert.equal(run(['database', 'basement']), 'base');
});

test('lc-substring rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
