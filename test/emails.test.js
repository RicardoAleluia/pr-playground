import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/emails.js';

test('emails', () => {
  assert.equal(run(['ask a@b.com, or c.d@e.org.']), 'a@b.com\nc.d@e.org');
  assert.equal(run(['nothing', 'here']), 'none');
});
