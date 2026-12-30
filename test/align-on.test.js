import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/align-on.js';

test('align-on', () => {
  assert.equal(run(['=', 'a = 1\nlong=2']), 'a    = 1\nlong = 2');
});

test('align-on rejects bad input', () => {
  assert.throws(() => run(['=']));
});
