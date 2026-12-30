import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sleep-cycles.js';

test('sleep-cycles', () => {
  assert.equal(run(['07:00']), '21:45 23:15 00:45');
});

test('sleep-cycles rejects bad input', () => {
  assert.throws(() => run(['7']));
});
