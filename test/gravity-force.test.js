import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/gravity-force.js';

test('gravity-force', () => {
  assert.equal(run(['1000', '1000', '1']), '0.000066743');
});

test('gravity-force rejects bad input', () => {
  assert.throws(() => run(['1', '2']));
});
