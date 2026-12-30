import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/travel-time.js';

test('travel-time', () => {
  assert.equal(run(['315', '90']), '3h 30m');
});

test('travel-time rejects bad input', () => {
  assert.throws(() => run(['315']));
});
