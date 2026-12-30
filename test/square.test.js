import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/square.js';

test('square', () => {
  assert.equal(run(['12']), '144');
});

test('square rejects bad input', () => {
  assert.throws(() => run(['a']));
});
