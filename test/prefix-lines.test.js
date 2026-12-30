import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/prefix-lines.js';

test('prefix-lines', () => {
  assert.equal(run(['> ', 'a\nb']), '> a\n> b');
});

test('prefix-lines rejects bad input', () => {
  assert.throws(() => run(['x']));
});
