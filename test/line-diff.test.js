import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/line-diff.js';

test('line-diff', () => {
  assert.equal(run(['a\nb\nc', 'a\nx\nc']), '  a\n- b\n+ x\n  c');
});

test('line-diff rejects bad input', () => {
  assert.throws(() => run(['a']));
});
