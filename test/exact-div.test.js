import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/exact-div.js';

test('exact-div', () => {
  assert.equal(run(['1', '7']), '0.(142857)');
  assert.equal(run(['1', '6']), '0.1(6)');
  assert.equal(run(['3', '4']), '0.75');
});

test('exact-div rejects bad input', () => {
  assert.throws(() => run(['1', '0']));
});
