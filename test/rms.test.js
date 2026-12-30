import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rms.js';

test('rms', () => {
  assert.equal(run(['1', '7']), '5');
});

test('rms rejects bad input', () => {
  assert.throws(() => run(['a']));
});
