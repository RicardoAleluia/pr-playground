import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/histogram.js';

test('histogram', () => {
  assert.equal(run(['2', '0', '1', '2', '9', '10']), '0: ###\n5: ##');
});

test('histogram rejects bad input', () => {
  assert.throws(() => run(['0', '1']));
  assert.throws(() => run(['2']));
});
