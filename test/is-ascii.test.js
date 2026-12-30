import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-ascii.js';

test('is-ascii', () => {
  assert.equal(run(['hello']), 'yes');
  assert.equal(run(['olá']), 'no');
});
