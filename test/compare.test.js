import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/compare.js';

test('compare', () => {
  assert.equal(run(['2', '10']), '<');
  assert.equal(run(['3', '3.0']), '=');
});

test('compare rejects bad input', () => {
  assert.throws(() => run(['1']));
});
