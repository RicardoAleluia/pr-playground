import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/soundex.js';

test('soundex', () => {
  assert.equal(run(['Robert']), 'R163');
  assert.equal(run(['Ashcraft']), 'A261');
  assert.equal(run(['Tymczak']), 'T522');
});

test('soundex rejects bad input', () => {
  assert.throws(() => run(['123']));
});
