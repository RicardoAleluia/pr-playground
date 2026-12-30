import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sphere-volume.js';

test('sphere-volume', () => {
  assert.equal(run(['1']), '4.1888');
});

test('sphere-volume rejects bad input', () => {
  assert.throws(() => run(['0']));
});
