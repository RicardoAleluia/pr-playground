import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sqmi2sqkm.js';

test('sqmi2sqkm', () => {
  assert.equal(run(['1']), '2.59');
});

test('sqmi2sqkm rejects bad input', () => {
  assert.throws(() => run(['a']));
});
