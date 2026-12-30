import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/digitsum.js';

test('digitsum', () => {
  assert.equal(run(['2026']), '10');
});

test('digitsum rejects bad input', () => {
  assert.throws(() => run(['1.5']));
});
