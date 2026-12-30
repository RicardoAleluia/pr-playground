import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sort-lines.js';

test('sort-lines', () => {
  assert.equal(run(['pear\napple\nfig']), 'apple\nfig\npear');
});
