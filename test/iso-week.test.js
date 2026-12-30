import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/iso-week.js';

test('iso-week', () => {
  assert.equal(run(['2026-01-01']), '2026-W01');
  assert.equal(run(['2021-01-03']), '2020-W53');
});

test('iso-week rejects bad input', () => {
  assert.throws(() => run(['nope']));
});
