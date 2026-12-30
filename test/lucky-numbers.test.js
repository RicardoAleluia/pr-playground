import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/lucky-numbers.js';

test('lucky-numbers', () => {
  assert.equal(run(['33']), '1 3 7 9 13 15 21 25 31 33');
});

test('lucky-numbers rejects bad input', () => {
  assert.throws(() => run(['0']));
});
