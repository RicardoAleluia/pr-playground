import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/max-loan.js';

test('max-loan', () => {
  assert.equal(run(['100', '12', '2']), '197.04');
  assert.equal(run(['100', '0', '12']), '1200.00');
});

test('max-loan rejects bad input', () => {
  assert.throws(() => run(['100', '12']));
});
