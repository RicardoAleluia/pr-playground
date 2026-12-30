import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/fuel-co2.js';

test('fuel-co2', () => {
  assert.equal(run(['diesel', '50']), '134');
});

test('fuel-co2 rejects bad input', () => {
  assert.throws(() => run(['coal', '5']));
});
