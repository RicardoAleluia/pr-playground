import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/next-birthday.js';

test('next-birthday', () => {
  assert.equal(run(['2000-01-02', '2026-12-30']), '3');
  assert.equal(run(['2000-12-30', '2026-12-30']), '0');
});

test('next-birthday rejects bad input', () => {
  assert.throws(() => run(['2000-01-02']));
});
