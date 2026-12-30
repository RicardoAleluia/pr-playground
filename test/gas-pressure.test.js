import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/gas-pressure.js';

test('gas-pressure', () => {
  assert.equal(run(['1', '22.414', '273.15']), '101.325');
});

test('gas-pressure rejects bad input', () => {
  assert.throws(() => run(['1', '2']));
});
