import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/to-fraction.js';

test('to-fraction', () => {
  assert.equal(run(['0.75']), '3/4');
  assert.equal(run(['-2.0']), '-2');
});

test('to-fraction rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
