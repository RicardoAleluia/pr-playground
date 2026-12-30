import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/tally.js';

test('tally', () => {
  assert.equal(run(['yes', 'no', 'yes']), 'yes: 2\nno: 1');
});
