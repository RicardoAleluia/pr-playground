import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/common-suffix.js';

test('common-suffix', () => {
  assert.equal(run(['testing', 'running']), 'ing');
});

test('common-suffix rejects bad input', () => {
  assert.throws(() => run([]));
});
