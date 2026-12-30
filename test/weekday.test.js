import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/weekday.js';

test('weekday', () => {
  assert.equal(run(['2000-01-01']), 'Saturday');
});

test('weekday rejects bad input', () => {
  assert.throws(() => run(['nope']));
});
