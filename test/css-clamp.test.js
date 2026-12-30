import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/css-clamp.js';

test('css-clamp', () => {
  assert.equal(run(['16', '32', '320', '1920']), 'clamp(1rem, 0.8rem + 1vw, 2rem)');
});

test('css-clamp rejects bad input', () => {
  assert.throws(() => run(['32', '16']));
});
