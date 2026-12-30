import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/softmax.js';

test('softmax', () => {
  assert.equal(run(['1', '1']), '0.5 0.5');
  assert.equal(run(['1', '2', '3']), '0.09 0.2447 0.6652');
});

test('softmax rejects bad input', () => {
  assert.throws(() => run(['a']));
});
