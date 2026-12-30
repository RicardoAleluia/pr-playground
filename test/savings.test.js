import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/savings.js';

test('savings', () => {
  assert.equal(run(['100', '12', '2']), '201.00');
  assert.equal(run(['100', '0', '12']), '1200.00');
});

test('savings rejects bad input', () => {
  assert.throws(() => run(['100', '12']));
});
