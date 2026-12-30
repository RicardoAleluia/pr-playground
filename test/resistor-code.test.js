import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/resistor-code.js';

test('resistor-code', () => {
  assert.equal(run(['brown', 'black', 'red']), '1kΩ');
  assert.equal(run(['yellow', 'violet', 'brown']), '470Ω');
});

test('resistor-code rejects bad input', () => {
  assert.throws(() => run(['brown', 'pink', 'red']));
});
