import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/nth-weekday.js';

test('nth-weekday', () => {
  assert.equal(run(['2026-11', '4', 'thursday']), '2026-11-26');
});

test('nth-weekday rejects bad input', () => {
  assert.throws(() => run(['2026-02', '5', 'mon']));
  assert.throws(() => run(['2026-02']));
});
