import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/inhg2hpa.js';

test('inhg2hpa', () => {
  assert.equal(run(['30']), '1015.9167');
});

test('inhg2hpa rejects bad input', () => {
  assert.throws(() => run(['a']));
});
