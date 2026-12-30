import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bit-not.js';

test('bit-not', () => {
  assert.equal(run(['5']), '250');
  assert.equal(run(['5', '4']), '10');
});

test('bit-not rejects bad input', () => {
  assert.throws(() => run(['256']));
});
