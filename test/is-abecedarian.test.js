import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-abecedarian.js';

test('is-abecedarian', () => {
  assert.equal(run(['almost']), 'yes');
  assert.equal(run(['hello']), 'no');
});

test('is-abecedarian rejects bad input', () => {
  assert.throws(() => run(['12']));
});
