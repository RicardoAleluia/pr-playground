import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/perfects.js';

test('perfects', () => {
  assert.equal(run(['1000']), '6 28 496');
  assert.equal(run(['5']), 'none');
});

test('perfects rejects bad input', () => {
  assert.throws(() => run(['0']));
});
