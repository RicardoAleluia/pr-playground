import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/atm2kpa.js';

test('atm2kpa', () => {
  assert.equal(run(['2']), '202.65');
});

test('atm2kpa rejects bad input', () => {
  assert.throws(() => run(['a']));
});
