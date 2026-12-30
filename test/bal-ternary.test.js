import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bal-ternary.js';

test('bal-ternary', () => {
  assert.equal(run(['5']), '+--');
  assert.equal(run(['-5']), '-++');
  assert.equal(run(['0']), '0');
});

test('bal-ternary rejects bad input', () => {
  assert.throws(() => run(['a']));
});
