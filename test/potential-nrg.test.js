import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/potential-nrg.js';

test('potential-nrg', () => {
  assert.equal(run(['1', '10']), '98.0665');
});

test('potential-nrg rejects bad input', () => {
  assert.throws(() => run(['1']));
});
