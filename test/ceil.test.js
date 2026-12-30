import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ceil.js';

test('ceil', () => {
  assert.equal(run(['1.2']), '2');
  assert.equal(run(['-0.5']), '0');
});

test('ceil rejects bad input', () => {
  assert.throws(() => run(['a']));
});
