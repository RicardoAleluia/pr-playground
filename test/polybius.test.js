import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/polybius.js';

test('polybius', () => {
  assert.equal(run(['hello']), '23 15 31 31 34');
});
