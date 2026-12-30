import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bitrate.js';

test('bitrate', () => {
  assert.equal(run(['750', '10']), '10');
});

test('bitrate rejects bad input', () => {
  assert.throws(() => run(['750']));
});
