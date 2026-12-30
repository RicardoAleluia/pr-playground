import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/at-least-once.js';

test('at-least-once', () => {
  assert.equal(run(['0.5', '3']), '0.875');
});

test('at-least-once rejects bad input', () => {
  assert.throws(() => run(['2', '3']));
});
