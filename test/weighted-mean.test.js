import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/weighted-mean.js';

test('weighted-mean', () => {
  assert.equal(run(['15:2', '18:1']), '16');
});

test('weighted-mean rejects bad input', () => {
  assert.throws(() => run(['15']));
  assert.throws(() => run(['1:0']));
});
