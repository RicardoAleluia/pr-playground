import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/redact-emails.js';

test('redact-emails', () => {
  assert.equal(run(['write to bob.s@example.com.']), 'write to [email].');
});
