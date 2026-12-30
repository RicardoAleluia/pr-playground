import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/wavelength.js';

test('wavelength', () => {
  assert.equal(run(['100000000']), '2.99792');
});

test('wavelength rejects bad input', () => {
  assert.throws(() => run(['0']));
});
