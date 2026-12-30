import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/force.js';

test('force', () => {
  assert.equal(run(['10', '2.5']), '25');
});

test('force rejects bad input', () => {
  assert.throws(() => run(['10']));
});
