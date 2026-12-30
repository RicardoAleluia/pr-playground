import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/deg2rad.js';

test('deg2rad', () => {
  assert.equal(run(['180']), '3.141593');
});

test('deg2rad rejects bad input', () => {
  assert.throws(() => run(['x']));
});
