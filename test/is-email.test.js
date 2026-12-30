import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-email.js';

test('is-email', () => {
  assert.equal(run(['ana.s+news@example.com']), 'yes');
  assert.equal(run(['ana@example']), 'no');
});
