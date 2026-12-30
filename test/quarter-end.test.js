import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/quarter-end.js';

test('quarter-end', () => {
  assert.equal(run(['2026-05-10']), '2026-06-30');
});

test('quarter-end rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
