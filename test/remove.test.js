import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/remove.js';

test('remove', () => {
  assert.equal(run(['l', 'hello', 'world']), 'heo word');
});

test('remove rejects bad input', () => {
  assert.throws(() => run([]));
});
