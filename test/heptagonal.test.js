import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/heptagonal.js';

test('heptagonal', () => {
  assert.equal(run(['5']), '1 7 18 34 55');
});

test('heptagonal rejects bad input', () => {
  assert.throws(() => run(['0']));
});
