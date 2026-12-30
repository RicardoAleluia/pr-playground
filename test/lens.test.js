import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/lens.js';

test('lens', () => {
  assert.equal(run(['10', '30']), '15 real');
  assert.equal(run(['10', '5']), '10 virtual');
  assert.equal(run(['10', '10']), 'no image');
});

test('lens rejects bad input', () => {
  assert.throws(() => run(['10']));
});
