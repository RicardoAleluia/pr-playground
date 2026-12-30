import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/only-digits.js';

test('only-digits', () => {
  assert.equal(run(['+351 912-345']), '351912345');
});
