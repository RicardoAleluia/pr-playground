import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bit-xor.js';

test('bit-xor', () => {
  assert.equal(run(['12', '10']), '6');
});

test('bit-xor rejects bad input', () => {
  assert.throws(() => run(['a']));
});
