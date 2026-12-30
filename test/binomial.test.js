import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/binomial.js';

test('binomial', () => {
  assert.equal(run(['4', '2', '0.5']), '0.375');
});

test('binomial rejects bad input', () => {
  assert.throws(() => run(['2', '3', '0.5']));
  assert.throws(() => run(['2', '1', '2']));
});
