import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/expected-value.js';

test('expected-value', () => {
  assert.equal(run(['10:0.2', '0:0.8']), '2');
});

test('expected-value rejects bad input', () => {
  assert.throws(() => run(['10:0.2']));
});
