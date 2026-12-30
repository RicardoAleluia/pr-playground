import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/lcs.js';

test('lcs', () => {
  assert.equal(run(['AGGTAB', 'GXTXAYB']), 'GTAB');
});

test('lcs rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
