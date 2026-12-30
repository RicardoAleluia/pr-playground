import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sqrt.js';

test('sqrt', () => {
  assert.equal(run(['144']), '12');
});

test('sqrt rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
