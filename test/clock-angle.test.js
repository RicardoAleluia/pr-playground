import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/clock-angle.js';

test('clock-angle', () => {
  assert.equal(run(['3:00']), '90');
  assert.equal(run(['3:30']), '75');
});

test('clock-angle rejects bad input', () => {
  assert.throws(() => run(['25:00']));
});
