import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/effective-rate.js';

test('effective-rate', () => {
  assert.equal(run(['12', '12']), '12.6825%');
  assert.equal(run(['5', '1']), '5%');
});

test('effective-rate rejects bad input', () => {
  assert.throws(() => run(['12']));
});
