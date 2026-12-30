import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/depreciation.js';

test('depreciation', () => {
  assert.equal(run(['1000', '100', '3']), 'year 1: 700.00\nyear 2: 400.00\nyear 3: 100.00');
});

test('depreciation rejects bad input', () => {
  assert.throws(() => run(['100', '1000', '3']));
});
