import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/padright.js';

test('padright', () => {
  assert.equal(run(['6', 'abc']), 'abc...');
});

test('padright rejects bad input', () => {
  assert.throws(() => run(['x', 'abc']));
});
