import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-armstrong.js';

test('is-armstrong', () => {
  assert.equal(run(['153']), 'yes');
  assert.equal(run(['154']), 'no');
});

test('is-armstrong rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
