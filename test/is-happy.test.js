import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-happy.js';

test('is-happy', () => {
  assert.equal(run(['19']), 'yes');
  assert.equal(run(['2']), 'no');
});

test('is-happy rejects bad input', () => {
  assert.throws(() => run(['0']));
});
