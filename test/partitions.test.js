import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/partitions.js';

test('partitions', () => {
  assert.equal(run(['10']), '42');
  assert.equal(run(['100']), '190569292');
});

test('partitions rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
