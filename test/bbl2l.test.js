import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bbl2l.js';

test('bbl2l', () => {
  assert.equal(run(['1']), '158.9873');
});

test('bbl2l rejects bad input', () => {
  assert.throws(() => run(['a']));
});
