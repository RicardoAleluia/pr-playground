import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/isomorphic.js';

test('isomorphic', () => {
  assert.equal(run(['egg', 'add']), 'yes');
  assert.equal(run(['foo', 'bar']), 'no');
});

test('isomorphic rejects bad input', () => {
  assert.throws(() => run(['egg']));
});
