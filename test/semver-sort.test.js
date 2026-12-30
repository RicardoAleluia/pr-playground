import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/semver-sort.js';

test('semver-sort', () => {
  assert.equal(run(['1.10.0', '1.2.0', 'v0.9.9']), 'v0.9.9 1.2.0 1.10.0');
});

test('semver-sort rejects bad input', () => {
  assert.throws(() => run(['1.2']));
});
