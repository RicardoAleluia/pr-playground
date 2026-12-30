import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ml2cup.js';

test('ml2cup', () => {
  assert.equal(run(['1000']), '4.2268');
});

test('ml2cup rejects bad input', () => {
  assert.throws(() => run(['a']));
});
