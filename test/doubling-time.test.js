import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/doubling-time.js';

test('doubling-time', () => {
  assert.equal(run(['100']), '1');
  assert.equal(run(['7']), '10.24');
});

test('doubling-time rejects bad input', () => {
  assert.throws(() => run(['0']));
});
