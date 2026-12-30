import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/pi.js';

test('pi', () => {
  assert.equal(run(['20']), '3.14159265358979323846');
  assert.equal(run(['0']), '3');
});

test('pi rejects bad input', () => {
  assert.throws(() => run(['1001']));
});
