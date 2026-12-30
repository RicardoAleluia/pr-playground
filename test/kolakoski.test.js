import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/kolakoski.js';

test('kolakoski', () => {
  assert.equal(run(['10']), '1 2 2 1 1 2 1 2 2 1');
});

test('kolakoski rejects bad input', () => {
  assert.throws(() => run(['0']));
});
