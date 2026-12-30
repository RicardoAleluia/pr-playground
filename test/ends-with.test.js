import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ends-with.js';

test('ends-with', () => {
  assert.equal(run(['.js', 'index.js']), 'yes');
  assert.equal(run(['.js', 'index.ts']), 'no');
});

test('ends-with rejects bad input', () => {
  assert.throws(() => run(['.js']));
});
