import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hsl2rgb.js';

test('hsl2rgb', () => {
  assert.equal(run(['30', '100', '50']), 'rgb(255, 128, 0)');
  assert.equal(run(['120', '100%', '25%']), 'rgb(0, 128, 0)');
});

test('hsl2rgb rejects bad input', () => {
  assert.throws(() => run(['30', '100']));
});
