import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/color-distance.js';

test('color-distance', () => {
  assert.equal(run(['#000000', '#ffffff']), '100');
  assert.equal(run(['#123456', '#123456']), '0');
});

test('color-distance rejects bad input', () => {
  assert.throws(() => run(['#000000']));
});
