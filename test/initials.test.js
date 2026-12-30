import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/initials.js';

test('initials', () => {
  assert.equal(run(['ada', 'lovelace']), 'AL');
});
