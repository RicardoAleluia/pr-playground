import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/time12.js';

test('time12', () => {
  assert.equal(run(['14:30']), '2:30 PM');
  assert.equal(run(['00:05']), '12:05 AM');
});

test('time12 rejects bad input', () => {
  assert.throws(() => run(['25:00']));
});
