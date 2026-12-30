import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/common-prefix.js';

test('common-prefix', () => {
  assert.equal(run(['flower', 'flow', 'flight']), 'fl');
  assert.equal(run(['dog', 'car']), '');
});

test('common-prefix rejects bad input', () => {
  assert.throws(() => run([]));
});
