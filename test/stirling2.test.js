import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/stirling2.js';

test('stirling2', () => {
  assert.equal(run(['4', '2']), '7');
  assert.equal(run(['5', '3']), '25');
});

test('stirling2 rejects bad input', () => {
  assert.throws(() => run(['2', '4']));
});
