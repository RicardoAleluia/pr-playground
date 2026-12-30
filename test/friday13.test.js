import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/friday13.js';

test('friday13', () => {
  assert.equal(run(['2026']), '2026-02-13 2026-03-13 2026-11-13');
});

test('friday13 rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
