import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/issn.js';

test('issn', () => {
  assert.equal(run(['0378-5955']), 'valid');
  assert.equal(run(['0378-5954']), 'invalid');
});

test('issn rejects bad input', () => {
  assert.throws(() => run(['123']));
});
