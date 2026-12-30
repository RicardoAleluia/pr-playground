import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/map-range.js';

test('map-range', () => {
  assert.equal(run(['5', '0', '10', '0', '100']), '50');
});

test('map-range rejects bad input', () => {
  assert.throws(() => run(['1', '2', '2', '0', '1']));
  assert.throws(() => run(['1']));
});
