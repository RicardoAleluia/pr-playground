import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/eu-date.js';

test('eu-date', () => {
  assert.equal(run(['2026-12-30']), '30/12/2026');
});

test('eu-date rejects bad input', () => {
  assert.throws(() => run(['30/12/2026']));
});
