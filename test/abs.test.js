import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/abs.js';

test('abs', () => {
  assert.equal(run(['-3.5']), '3.5');
});

test('abs rejects bad input', () => {
  assert.throws(() => run(['a']));
});
