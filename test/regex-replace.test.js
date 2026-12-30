import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/regex-replace.js';

test('regex-replace', () => {
  assert.equal(run(['(\\w+)@', '<$1> at ', 'ana@home']), '<ana> at home');
});

test('regex-replace rejects bad input', () => {
  assert.throws(() => run(['(', 'x', 'abc']));
  assert.throws(() => run(['a']));
});
