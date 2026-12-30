import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/derangements.js';

test('derangements', () => {
  assert.equal(run(['4']), '9');
  assert.equal(run(['0']), '1');
});

test('derangements rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
