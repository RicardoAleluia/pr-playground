import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/syllables.js';

test('syllables', () => {
  assert.equal(run(['banana']), '3');
  assert.equal(run(['table']), '2');
  assert.equal(run(['the']), '1');
});

test('syllables rejects bad input', () => {
  assert.throws(() => run(['123']));
});
