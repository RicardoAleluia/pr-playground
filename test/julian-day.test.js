import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/julian-day.js';

test('julian-day', () => {
  assert.equal(run(['2000-01-01']), '2451545');
});

test('julian-day rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
