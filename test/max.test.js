import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/max.js';

test('max', () => {
  assert.equal(run(['3', '-1', '20']), '20');
});

test('max rejects bad input', () => {
  assert.throws(() => run([]));
});
