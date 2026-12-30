import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hours-decimal.js';

test('hours-decimal', () => {
  assert.equal(run(['7:45']), '7.75');
});

test('hours-decimal rejects bad input', () => {
  assert.throws(() => run(['7:75']));
});
