import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hamming.js';

test('hamming', () => {
  assert.equal(run(['karolin', 'kathrin']), '3');
});

test('hamming rejects bad input', () => {
  assert.throws(() => run(['a', 'ab']));
});
