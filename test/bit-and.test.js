import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bit-and.js';

test('bit-and', () => {
  assert.equal(run(['12', '10']), '8');
});

test('bit-and rejects bad input', () => {
  assert.throws(() => run(['a']));
});
