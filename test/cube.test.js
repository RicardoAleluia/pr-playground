import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cube.js';

test('cube', () => {
  assert.equal(run(['3']), '27');
});

test('cube rejects bad input', () => {
  assert.throws(() => run(['a']));
});
