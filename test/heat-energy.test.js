import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/heat-energy.js';

test('heat-energy', () => {
  assert.equal(run(['1', '10']), '41860');
});

test('heat-energy rejects bad input', () => {
  assert.throws(() => run(['1']));
});
