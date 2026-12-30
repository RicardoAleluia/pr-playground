import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ip-range.js';

test('ip-range', () => {
  assert.equal(run(['10.0.0.5/30']), '10.0.0.4\n10.0.0.5\n10.0.0.6\n10.0.0.7');
});

test('ip-range rejects bad input', () => {
  assert.throws(() => run(['10.0.0.0/8']));
});
