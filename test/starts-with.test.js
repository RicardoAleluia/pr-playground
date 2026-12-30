import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/starts-with.js';

test('starts-with', () => {
  assert.equal(run(['he', 'hello']), 'yes');
  assert.equal(run(['lo', 'hello']), 'no');
});

test('starts-with rejects bad input', () => {
  assert.throws(() => run(['he']));
});
