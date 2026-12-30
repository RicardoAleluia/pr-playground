import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rgb2cmyk.js';

test('rgb2cmyk', () => {
  assert.equal(run(['255', '128', '0']), 'cmyk(0%, 50%, 100%, 0%)');
  assert.equal(run(['0', '0', '0']), 'cmyk(0%, 0%, 0%, 100%)');
});

test('rgb2cmyk rejects bad input', () => {
  assert.throws(() => run(['1', '2']));
});
