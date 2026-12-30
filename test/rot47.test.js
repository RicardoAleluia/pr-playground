import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rot47.js';

test('rot47', () => {
  assert.equal(run(['Hello!']), 'w6==@P');
  assert.equal(run(['w6==@P']), 'Hello!');
});
