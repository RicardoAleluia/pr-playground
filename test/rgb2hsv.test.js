import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rgb2hsv.js';

test('rgb2hsv', () => {
  assert.equal(run(['0', '128', '0']), 'hsv(120, 100%, 50%)');
  assert.equal(run(['0', '0', '0']), 'hsv(0, 0%, 0%)');
});

test('rgb2hsv rejects bad input', () => {
  assert.throws(() => run(['1', '2']));
});
