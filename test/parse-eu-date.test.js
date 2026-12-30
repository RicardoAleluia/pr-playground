import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/parse-eu-date.js';

test('parse-eu-date', () => {
  assert.equal(run(['5/12/2026']), '2026-12-05');
});

test('parse-eu-date rejects bad input', () => {
  assert.throws(() => run(['31/02/2026']));
  assert.throws(() => run(['2026-12-05']));
});
