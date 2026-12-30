import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/head.js';

test('head', () => {
  assert.equal(run(['2', 'a\nb\nc']), 'a\nb');
});

test('head rejects bad input', () => {
  assert.throws(() => run(['x', 'a']));
});
