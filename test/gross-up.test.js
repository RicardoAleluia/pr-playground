import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/gross-up.js';

test('gross-up', () => {
  assert.equal(run(['90', '10']), '100.00');
  assert.equal(run(['96', '3', '1']), '100.00');
});

test('gross-up rejects bad input', () => {
  assert.throws(() => run(['90']));
});
