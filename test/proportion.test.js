import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/proportion.js';

test('proportion', () => {
  assert.equal(run(['2', '3', '10']), '15');
});

test('proportion rejects bad input', () => {
  assert.throws(() => run(['0', '1', '2']));
});
