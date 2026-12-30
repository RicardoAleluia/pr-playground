import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/triangle-area.js';

test('triangle-area', () => {
  assert.equal(run(['3', '4', '5']), '6');
});

test('triangle-area rejects bad input', () => {
  assert.throws(() => run(['1', '2', '9']));
});
