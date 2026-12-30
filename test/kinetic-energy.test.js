import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/kinetic-energy.js';

test('kinetic-energy', () => {
  assert.equal(run(['2', '3']), '9');
});

test('kinetic-energy rejects bad input', () => {
  assert.throws(() => run(['2']));
});
