import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/log10.js';

test('log10', () => {
  assert.equal(run(['1000']), '3');
});

test('log10 rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
