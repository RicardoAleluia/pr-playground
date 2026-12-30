import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/from-unix.js';

test('from-unix', () => {
  assert.equal(run(['0']), '1970-01-01T00:00:00.000Z');
  assert.equal(run(['1700000000']), '2023-11-14T22:13:20.000Z');
});

test('from-unix rejects bad input', () => {
  assert.throws(() => run(['x']));
});
