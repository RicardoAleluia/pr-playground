import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/age.js';

test('age', () => {
  assert.equal(run(['2000-06-15', '2026-06-14']), '25');
  assert.equal(run(['2000-06-15', '2026-06-15']), '26');
});

test('age rejects bad input', () => {
  assert.throws(() => run(['2000-06-15']));
  assert.throws(() => run(['2026-01-01', '2000-01-01']));
});
