import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/photon-energy.js';

test('photon-energy', () => {
  assert.equal(run(['500']), '2.47968');
});

test('photon-energy rejects bad input', () => {
  assert.throws(() => run(['0']));
});
