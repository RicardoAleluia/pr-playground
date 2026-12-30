import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-numeric.js';

test('is-numeric', () => {
  assert.equal(run(['-3.5']), 'yes');
  assert.equal(run(['3a']), 'no');
});
