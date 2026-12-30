import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/season.js';

test('season', () => {
  assert.equal(run(['2026-12-30']), 'winter');
  assert.equal(run(['2026-12-30', 'south']), 'summer');
  assert.equal(run(['2026-04-01']), 'spring');
});

test('season rejects bad input', () => {
  assert.throws(() => run(['2026-12-30', 'east']));
});
