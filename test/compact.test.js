import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/compact.js';

test('compact', () => {
  assert.equal(run(['1500']), '1.5K');
  assert.equal(run(['2300000']), '2.3M');
  assert.equal(run(['42']), '42');
});

test('compact rejects bad input', () => {
  assert.throws(() => run(['a']));
});
