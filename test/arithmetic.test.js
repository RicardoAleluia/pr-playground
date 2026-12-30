import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/arithmetic.js';

test('arithmetic', () => {
  assert.equal(run(['2', '3', '4']), '2 5 8 11');
});

test('arithmetic rejects bad input', () => {
  assert.throws(() => run(['2', '3']));
});
