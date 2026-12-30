import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/asin.js';

test('asin', () => {
  assert.equal(run(['0.5']), '30');
});

test('asin rejects bad input', () => {
  assert.throws(() => run(['2']));
});
