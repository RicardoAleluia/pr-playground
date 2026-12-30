import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cubes.js';

test('cubes', () => {
  assert.equal(run(['4']), '1 8 27 64');
});

test('cubes rejects bad input', () => {
  assert.throws(() => run(['0']));
});
