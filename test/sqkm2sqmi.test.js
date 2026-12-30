import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sqkm2sqmi.js';

test('sqkm2sqmi', () => {
  assert.equal(run(['100']), '38.6102');
});

test('sqkm2sqmi rejects bad input', () => {
  assert.throws(() => run(['a']));
});
