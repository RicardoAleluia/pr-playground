import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/add-years.js';

test('add-years', () => {
  assert.equal(run(['2024-02-29', '1']), '2025-02-28');
});

test('add-years rejects bad input', () => {
  assert.throws(() => run(['2024-02-29']));
});
