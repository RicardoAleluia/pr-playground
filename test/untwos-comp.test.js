import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/untwos-comp.js';

test('untwos-comp', () => {
  assert.equal(run(['11111011']), '-5');
  assert.equal(run(['0101']), '5');
});

test('untwos-comp rejects bad input', () => {
  assert.throws(() => run(['12']));
});
