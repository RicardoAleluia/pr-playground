import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/insert.js';

test('insert', () => {
  assert.equal(run(['2', 'XX', 'abcd']), 'abXXcd');
});

test('insert rejects bad input', () => {
  assert.throws(() => run(['-1', 'a', 'b']));
});
