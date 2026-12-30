import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-square.js';

test('is-square', () => {
  assert.equal(run(['49']), 'yes');
  assert.equal(run(['50']), 'no');
});

test('is-square rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
