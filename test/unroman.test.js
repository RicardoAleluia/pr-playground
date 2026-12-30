import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/unroman.js';

test('unroman', () => {
  assert.equal(run(['MMXXVI']), '2026');
  assert.equal(run(['mcmxciv']), '1994');
});

test('unroman rejects bad input', () => {
  assert.throws(() => run(['IIII']));
});
