import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/roi.js';

test('roi', () => {
  assert.equal(run(['200', '250']), '25%');
});

test('roi rejects bad input', () => {
  assert.throws(() => run(['0', '10']));
});
