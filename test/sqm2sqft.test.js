import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sqm2sqft.js';

test('sqm2sqft', () => {
  assert.equal(run(['100']), '1076.391');
});

test('sqm2sqft rejects bad input', () => {
  assert.throws(() => run(['a']));
});
