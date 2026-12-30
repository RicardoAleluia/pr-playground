import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/tan.js';

test('tan', () => {
  assert.equal(run(['45']), '1');
});

test('tan rejects bad input', () => {
  assert.throws(() => run(['90']));
});
