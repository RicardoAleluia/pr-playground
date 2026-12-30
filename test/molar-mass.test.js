import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/molar-mass.js';

test('molar-mass', () => {
  assert.equal(run(['H2O']), '18.015 g/mol');
  assert.equal(run(['Ca(OH)2']), '74.092 g/mol');
});

test('molar-mass rejects bad input', () => {
  assert.throws(() => run(['Xx2']));
  assert.throws(() => run(['(H2O']));
});
