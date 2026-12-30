import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/pace2speed.js';

test('pace2speed', () => {
  assert.equal(run(['5:00']), '12');
});

test('pace2speed rejects bad input', () => {
  assert.throws(() => run(['fast']));
});
