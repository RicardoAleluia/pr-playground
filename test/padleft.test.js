import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/padleft.js';

test('padleft', () => {
  assert.equal(run(['6', 'abc']), '...abc');
});

test('padleft rejects bad input', () => {
  assert.throws(() => run(['x', 'abc']));
});
