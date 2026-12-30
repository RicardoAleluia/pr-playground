import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/snowflake-time.js';

test('snowflake-time', () => {
  assert.equal(run(['175928847299117063']), '2016-04-30T11:18:25.796Z');
});

test('snowflake-time rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
