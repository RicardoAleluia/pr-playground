import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/pentagonal.js';

test('pentagonal', () => {
  assert.equal(run(['5']), '1 5 12 22 35');
});

test('pentagonal rejects bad input', () => {
  assert.throws(() => run(['0']));
});
