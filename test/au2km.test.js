import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/au2km.js';

test('au2km', () => {
  assert.equal(run(['1']), '149597870.7');
});

test('au2km rejects bad input', () => {
  assert.throws(() => run(['a']));
});
