import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/floor.js';

test('floor', () => {
  assert.equal(run(['-1.2']), '-2');
});

test('floor rejects bad input', () => {
  assert.throws(() => run(['a']));
});
