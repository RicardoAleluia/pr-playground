import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cmyk2rgb.js';

test('cmyk2rgb', () => {
  assert.equal(run(['0', '50', '100', '0']), 'rgb(255, 128, 0)');
});

test('cmyk2rgb rejects bad input', () => {
  assert.throws(() => run(['0', '50', '100']));
});
