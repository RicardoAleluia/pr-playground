import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/dividend-yield.js';

test('dividend-yield', () => {
  assert.equal(run(['2', '50']), '4%');
});

test('dividend-yield rejects bad input', () => {
  assert.throws(() => run(['2']));
});
