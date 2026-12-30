import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/trimmed-mean.js';

test('trimmed-mean', () => {
  assert.equal(run(['1', '5', '6', '7', '100']), '6');
});

test('trimmed-mean rejects bad input', () => {
  assert.throws(() => run(['1', '2']));
});
