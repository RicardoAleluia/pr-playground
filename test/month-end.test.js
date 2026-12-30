import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/month-end.js';

test('month-end', () => {
  assert.equal(run(['2024-02-10']), '2024-02-29');
});

test('month-end rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
