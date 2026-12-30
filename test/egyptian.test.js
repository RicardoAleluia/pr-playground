import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/egyptian.js';

test('egyptian', () => {
  assert.equal(run(['7/15']), '1/3 + 1/8 + 1/120');
});

test('egyptian rejects bad input', () => {
  assert.throws(() => run(['3/2']));
});
