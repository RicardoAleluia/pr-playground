import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/subscript.js';

test('subscript', () => {
  assert.equal(run(['H2O']), 'H₂O');
});
