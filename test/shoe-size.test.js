import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/shoe-size.js';

test('shoe-size', () => {
  assert.equal(run(['26.5']), '42');
});

test('shoe-size rejects bad input', () => {
  assert.throws(() => run(['5']));
});
