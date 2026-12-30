import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bell.js';

test('bell', () => {
  assert.equal(run(['6']), '1 1 2 5 15 52');
});

test('bell rejects bad input', () => {
  assert.throws(() => run(['0']));
});
