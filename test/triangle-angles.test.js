import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/triangle-angles.js';

test('triangle-angles', () => {
  assert.equal(run(['3', '4', '5']), '36.87 53.13 90');
});

test('triangle-angles rejects bad input', () => {
  assert.throws(() => run(['1', '2', '9']));
});
