import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sample-size.js';

test('sample-size', () => {
  assert.equal(run(['5']), '385');
  assert.equal(run(['3']), '1068');
});

test('sample-size rejects bad input', () => {
  assert.throws(() => run(['0']));
});
