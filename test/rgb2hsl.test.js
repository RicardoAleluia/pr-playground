import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rgb2hsl.js';

test('rgb2hsl', () => {
  assert.equal(run(['255', '128', '0']), 'hsl(30, 100%, 50%)');
  assert.equal(run(['128', '128', '128']), 'hsl(0, 0%, 50%)');
});

test('rgb2hsl rejects bad input', () => {
  assert.throws(() => run(['1', '2']));
  assert.throws(() => run(['256', '0', '0']));
});
