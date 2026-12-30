import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-subset.js';

test('is-subset', () => {
  assert.equal(run(['a,b', 'c,b,a']), 'yes');
  assert.equal(run(['a,x', 'a,b']), 'no');
});

test('is-subset rejects bad input', () => {
  assert.throws(() => run(['a']));
});
