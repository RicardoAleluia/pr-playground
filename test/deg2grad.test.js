import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/deg2grad.js';

test('deg2grad', () => {
  assert.equal(run(['90']), '100');
});

test('deg2grad rejects bad input', () => {
  assert.throws(() => run(['a']));
});
