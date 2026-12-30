import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/index-of.js';

test('index-of', () => {
  assert.equal(run(['wor', 'hello', 'world']), '6');
  assert.equal(run(['x', 'hello']), '-1');
});

test('index-of rejects bad input', () => {
  assert.throws(() => run([]));
});
