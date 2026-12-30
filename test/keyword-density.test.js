import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/keyword-density.js';

test('keyword-density', () => {
  assert.equal(run(['the', 'the', 'cat', 'and', 'the', 'dog']), '2 of 5 (40%)');
});

test('keyword-density rejects bad input', () => {
  assert.throws(() => run(['the']));
});
