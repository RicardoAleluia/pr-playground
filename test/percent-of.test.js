import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/percent-of.js';

test('percent-of', () => {
  assert.equal(run(['15', '80']), '12');
});

test('percent-of rejects bad input', () => {
  assert.throws(() => run(['15']));
});
