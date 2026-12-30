import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/tz-convert.js';

test('tz-convert', () => {
  assert.equal(run(['14:30', '+01:00', '-05:00']), '08:30');
  assert.equal(run(['22:00', '+00:00', '+05:30']), '03:30 (next day)');
});

test('tz-convert rejects bad input', () => {
  assert.throws(() => run(['14:30', '+01:00']));
});
