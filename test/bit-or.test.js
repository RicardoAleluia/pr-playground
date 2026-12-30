import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bit-or.js';

test('bit-or', () => {
  assert.equal(run(['12', '10']), '14');
});

test('bit-or rejects bad input', () => {
  assert.throws(() => run(['a']));
});
