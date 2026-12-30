import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-amicable.js';

test('is-amicable', () => {
  assert.equal(run(['220', '284']), 'yes');
  assert.equal(run(['6', '6']), 'no');
});

test('is-amicable rejects bad input', () => {
  assert.throws(() => run(['220']));
});
