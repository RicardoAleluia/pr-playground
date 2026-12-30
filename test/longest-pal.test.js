import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/longest-pal.js';

test('longest-pal', () => {
  assert.equal(run(['bananas']), 'anana');
  assert.equal(run(['xabbay']), 'abba');
});

test('longest-pal rejects bad input', () => {
  assert.throws(() => run([]));
});
