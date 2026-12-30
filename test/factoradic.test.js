import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/factoradic.js';

test('factoradic', () => {
  assert.equal(run(['463']), '3:4:1:0:1:0');
  assert.equal(run(['0']), '0');
});

test('factoradic rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
