import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hsv2rgb.js';

test('hsv2rgb', () => {
  assert.equal(run(['0', '100', '100']), 'rgb(255, 0, 0)');
  assert.equal(run(['240', '100%', '100%']), 'rgb(0, 0, 255)');
});

test('hsv2rgb rejects bad input', () => {
  assert.throws(() => run(['0', '100']));
});
