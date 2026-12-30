import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/triangle.js';

test('triangle', () => {
  assert.equal(run(['3']), '*\n**\n***');
});

test('triangle rejects bad input', () => {
  assert.throws(() => run(['0']));
});
