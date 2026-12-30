import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/pc2ly.js';

test('pc2ly', () => {
  assert.equal(run(['1']), '3.2616');
});

test('pc2ly rejects bad input', () => {
  assert.throws(() => run(['a']));
});
