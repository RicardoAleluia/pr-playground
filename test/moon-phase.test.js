import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/moon-phase.js';

test('moon-phase', () => {
  assert.equal(run(['2000-01-06']), 'new moon');
  assert.equal(run(['2000-01-21']), 'full moon');
});

test('moon-phase rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
