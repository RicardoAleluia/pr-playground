import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/km2mi.js';

test('km2mi', () => {
  assert.equal(run(['10']), '6.21');
});

test('km2mi rejects bad input', () => {
  assert.throws(() => run(['x']));
});
