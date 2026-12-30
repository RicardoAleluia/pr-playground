import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ncr.js';

test('ncr', () => {
  assert.equal(run(['5', '2']), '10');
  assert.equal(run(['49', '6']), '13983816');
});

test('ncr rejects bad input', () => {
  assert.throws(() => run(['2', '5']));
});
