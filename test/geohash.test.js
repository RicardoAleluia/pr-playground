import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/geohash.js';

test('geohash', () => {
  assert.equal(run(['57.64911,10.40744', '11']), 'u4pruydqqvj');
});

test('geohash rejects bad input', () => {
  assert.throws(() => run(['95,0']));
});
