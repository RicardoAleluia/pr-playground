import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/psi2kpa.js';

test('psi2kpa', () => {
  assert.equal(run(['30']), '206.8427');
});

test('psi2kpa rejects bad input', () => {
  assert.throws(() => run(['a']));
});
