import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/centroid.js';

test('centroid', () => {
  assert.equal(run(['0,0', '4,0', '2,6']), '2,2');
});

test('centroid rejects bad input', () => {
  assert.throws(() => run(['a']));
});
