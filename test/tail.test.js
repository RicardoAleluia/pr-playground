import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/tail.js';

test('tail', () => {
  assert.equal(run(['2', 'a\nb\nc']), 'b\nc');
  assert.equal(run(['0', 'a\nb']), '');
});

test('tail rejects bad input', () => {
  assert.throws(() => run(['x', 'a']));
});
