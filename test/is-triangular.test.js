import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-triangular.js';

test('is-triangular', () => {
  assert.equal(run(['10']), 'yes');
  assert.equal(run(['11']), 'no');
});

test('is-triangular rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
