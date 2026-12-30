import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bmr.js';

test('bmr', () => {
  assert.equal(run(['male', '80', '180', '30']), '1780');
  assert.equal(run(['female', '60', '165', '30']), '1320');
});

test('bmr rejects bad input', () => {
  assert.throws(() => run(['x', '80', '180', '30']));
});
