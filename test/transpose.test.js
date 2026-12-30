import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/transpose.js';

test('transpose', () => {
  assert.equal(run(['1,2,3;4,5,6']), '1,4;2,5;3,6');
});

test('transpose rejects bad input', () => {
  assert.throws(() => run(['1,2;3']));
});
