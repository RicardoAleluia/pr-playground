import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/times-table.js';

test('times-table', () => {
  assert.equal(run(['3']), '3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30');
});

test('times-table rejects bad input', () => {
  assert.throws(() => run(['a']));
});
