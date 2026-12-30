import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/semiprimes.js';

test('semiprimes', () => {
  assert.equal(run(['15']), '4 6 9 10 14 15');
  assert.equal(run(['3']), 'none');
});

test('semiprimes rejects bad input', () => {
  assert.throws(() => run(['0']));
});
