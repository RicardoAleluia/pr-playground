import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mass-energy.js';

test('mass-energy', () => {
  assert.equal(run(['1']), '89875500000000000');
});

test('mass-energy rejects bad input', () => {
  assert.throws(() => run(['0']));
});
