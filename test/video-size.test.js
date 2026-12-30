import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/video-size.js';

test('video-size', () => {
  assert.equal(run(['8', '10']), '600');
});

test('video-size rejects bad input', () => {
  assert.throws(() => run(['8']));
});
