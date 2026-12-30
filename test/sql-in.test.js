import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sql-in.js';

test('sql-in', () => {
  assert.equal(run(['1', "O'Neil", '007']), "(1, 'O''Neil', '007')");
});

test('sql-in rejects bad input', () => {
  assert.throws(() => run([]));
});
