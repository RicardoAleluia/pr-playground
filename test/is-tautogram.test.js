import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-tautogram.js';

test('is-tautogram', () => {
  assert.equal(run(['Peter', 'picked', 'peppers']), 'yes');
  assert.equal(run(['hello', 'world']), 'no');
});

test('is-tautogram rejects bad input', () => {
  assert.throws(() => run([]));
});
