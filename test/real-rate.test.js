import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/real-rate.js';

test('real-rate', () => {
  assert.equal(run(['10', '10']), '0%');
  assert.equal(run(['7', '3']), '3.88%');
});

test('real-rate rejects bad input', () => {
  assert.throws(() => run(['7']));
});
