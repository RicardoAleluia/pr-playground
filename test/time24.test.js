import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/time24.js';

test('time24', () => {
  assert.equal(run(['2:30', 'PM']), '14:30');
  assert.equal(run(['12:05am']), '00:05');
});

test('time24 rejects bad input', () => {
  assert.throws(() => run(['14:30']));
});
