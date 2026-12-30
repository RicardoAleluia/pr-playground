import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/in-subnet.js';

test('in-subnet', () => {
  assert.equal(run(['10.0.0.0/8', '10.1.2.3']), 'yes');
  assert.equal(run(['10.0.0.0/8', '11.1.2.3']), 'no');
});

test('in-subnet rejects bad input', () => {
  assert.throws(() => run(['10.0.0.0/8']));
});
