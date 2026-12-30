import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/tongue.js';

test('tongue', () => {
  assert.equal(run(['hello']), 'hepellopo');
});
