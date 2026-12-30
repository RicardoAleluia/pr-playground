import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hp2kw.js';

test('hp2kw', () => {
  assert.equal(run(['100']), '74.57');
});

test('hp2kw rejects bad input', () => {
  assert.throws(() => run(['a']));
});
