import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/happy-numbers.js';

test('happy-numbers', () => {
  assert.equal(run(['20']), '1 7 10 13 19');
});

test('happy-numbers rejects bad input', () => {
  assert.throws(() => run(['0']));
});
