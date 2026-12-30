import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/plate-pt.js';

test('plate-pt', () => {
  assert.equal(run(['AA-01-BC']), 'yes');
  assert.equal(run(['A-123-BC']), 'no');
});
