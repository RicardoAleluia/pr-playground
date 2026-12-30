import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-lower.js';

test('is-lower', () => {
  assert.equal(run(['abc 1']), 'yes');
  assert.equal(run(['Abc']), 'no');
});
