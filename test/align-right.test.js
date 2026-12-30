import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/align-right.js';

test('align-right', () => {
  assert.equal(run(['5', 'a\nbcd']), '    a\n  bcd');
});

test('align-right rejects bad input', () => {
  assert.throws(() => run(['0', 'a']));
});
