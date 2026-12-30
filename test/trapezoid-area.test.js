import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/trapezoid-area.js';

test('trapezoid-area', () => {
  assert.equal(run(['3', '5', '4']), '16');
});

test('trapezoid-area rejects bad input', () => {
  assert.throws(() => run(['3', '5']));
});
