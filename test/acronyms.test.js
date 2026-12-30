import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/acronyms.js';

test('acronyms', () => {
  assert.equal(run(['NASA and the EU met; NASA won']), 'NASA EU');
  assert.equal(run(['none', 'here']), 'none');
});
