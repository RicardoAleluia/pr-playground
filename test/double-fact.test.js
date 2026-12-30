import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/double-fact.js';

test('double-fact', () => {
  assert.equal(run(['7']), '105');
  assert.equal(run(['0']), '1');
});

test('double-fact rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
