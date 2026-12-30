import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/duration.js';

test('duration', () => {
  assert.equal(run(['3725']), '1h 2m 5s');
  assert.equal(run(['0']), '0h 0m 0s');
});

test('duration rejects bad input', () => {
  assert.throws(() => run(['1.5']));
});
