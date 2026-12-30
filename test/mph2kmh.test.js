import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mph2kmh.js';

test('mph2kmh', () => {
  assert.equal(run(['60']), '96.5606');
});

test('mph2kmh rejects bad input', () => {
  assert.throws(() => run(['a']));
});
