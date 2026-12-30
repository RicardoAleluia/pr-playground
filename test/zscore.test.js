import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/zscore.js';

test('zscore', () => {
  assert.equal(run(['130', '100', '15']), '2');
});

test('zscore rejects bad input', () => {
  assert.throws(() => run(['1', '2', '0']));
});
