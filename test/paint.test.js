import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/paint.js';

test('paint', () => {
  assert.equal(run(['50', '2', '10']), '10');
});

test('paint rejects bad input', () => {
  assert.throws(() => run(['50', '2']));
});
