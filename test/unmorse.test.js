import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/unmorse.js';

test('unmorse', () => {
  assert.equal(run(['... --- ... / -- .']), 'sos me');
});

test('unmorse rejects bad input', () => {
  assert.throws(() => run(['......-']));
});
