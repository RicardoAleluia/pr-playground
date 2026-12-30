import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/download-time.js';

test('download-time', () => {
  assert.equal(run(['4500', '100']), '0h 6m 0s');
});

test('download-time rejects bad input', () => {
  assert.throws(() => run(['4500']));
});
