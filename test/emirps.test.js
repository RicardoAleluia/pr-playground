import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/emirps.js';

test('emirps', () => {
  assert.equal(run(['40']), '13 17 31 37');
  assert.equal(run(['10']), 'none');
});

test('emirps rejects bad input', () => {
  assert.throws(() => run(['0']));
});
