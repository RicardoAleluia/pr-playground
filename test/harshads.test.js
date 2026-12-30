import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/harshads.js';

test('harshads', () => {
  assert.equal(run(['21']), '1 2 3 4 5 6 7 8 9 10 12 18 20 21');
});

test('harshads rejects bad input', () => {
  assert.throws(() => run(['0']));
});
