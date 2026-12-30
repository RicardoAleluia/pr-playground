import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/zscores.js';

test('zscores', () => {
  assert.equal(run(['2', '4', '4', '4', '5', '5', '7', '9']), '-1.5 -0.5 -0.5 -0.5 0 0 1 2');
});

test('zscores rejects bad input', () => {
  assert.throws(() => run(['5', '5']));
});
