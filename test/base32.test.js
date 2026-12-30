import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/base32.js';

test('base32', () => {
  assert.equal(run(['foobar']), 'MZXW6YTBOI======');
  assert.equal(run(['hello']), 'NBSWY3DP');
});
