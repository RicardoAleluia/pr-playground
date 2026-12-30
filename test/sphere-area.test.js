import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sphere-area.js';

test('sphere-area', () => {
  assert.equal(run(['1']), '12.5664');
});

test('sphere-area rejects bad input', () => {
  assert.throws(() => run(['0']));
});
