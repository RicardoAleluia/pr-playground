import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-upper.js';

test('is-upper', () => {
  assert.equal(run(['ABC 1']), 'yes');
  assert.equal(run(['Abc']), 'no');
});
