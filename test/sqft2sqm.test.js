import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sqft2sqm.js';

test('sqft2sqm', () => {
  assert.equal(run(['1000']), '92.903');
});

test('sqft2sqm rejects bad input', () => {
  assert.throws(() => run(['a']));
});
