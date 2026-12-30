import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mode.js';

test('mode', () => {
  assert.equal(run(['1', '2', '2', '3']), '2');
  assert.equal(run(['1', '1', '2', '2']), '1 2');
});

test('mode rejects bad input', () => {
  assert.throws(() => run([]));
});
