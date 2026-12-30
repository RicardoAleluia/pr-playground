import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/margin.js';

test('margin', () => {
  assert.equal(run(['60', '100']), '40%');
});

test('margin rejects bad input', () => {
  assert.throws(() => run(['60']));
});
