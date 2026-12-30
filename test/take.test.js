import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/take.js';

test('take', () => {
  assert.equal(run(['2', 'one', 'two', 'three']), 'one two');
});

test('take rejects bad input', () => {
  assert.throws(() => run(['x', 'one']));
});
