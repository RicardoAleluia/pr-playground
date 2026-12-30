import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/calendar.js';

test('calendar', () => {
  assert.equal(run(['2026-02']), 'Mo Tu We Th Fr Sa Su\n                   1\n 2  3  4  5  6  7  8\n 9 10 11 12 13 14 15\n16 17 18 19 20 21 22\n23 24 25 26 27 28');
});

test('calendar rejects bad input', () => {
  assert.throws(() => run(['2026-13']));
});
