import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bin.js';

test('bin', () => {
  assert.equal(run(['10']), '1010');
});

test('bin rejects bad input', () => {
  assert.throws(() => run(['1.5']));
});
