import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/orcid.js';

test('orcid', () => {
  assert.equal(run(['0000-0002-1825-0097']), 'valid');
  assert.equal(run(['0000-0002-1825-0098']), 'invalid');
});

test('orcid rejects bad input', () => {
  assert.throws(() => run(['123']));
});
