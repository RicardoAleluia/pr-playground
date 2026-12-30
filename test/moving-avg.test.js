import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/moving-avg.js';

test('moving-avg', () => {
  assert.equal(run(['3', '1', '2', '3', '4', '5']), '2 3 4');
});

test('moving-avg rejects bad input', () => {
  assert.throws(() => run(['4', '1', '2']));
});
