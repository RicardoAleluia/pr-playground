import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/aliquot.js';

test('aliquot', () => {
  assert.equal(run(['10']), '10 8 7 1 0');
  assert.equal(run(['6']), '6 6');
});

test('aliquot rejects bad input', () => {
  assert.throws(() => run(['0']));
});
