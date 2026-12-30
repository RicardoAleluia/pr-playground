import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/semver-compare.js';

test('semver-compare', () => {
  assert.equal(run(['1.2.3', '1.10.0']), '<');
  assert.equal(run(['v2.0.0', '2.0.0']), '=');
});

test('semver-compare rejects bad input', () => {
  assert.throws(() => run(['1.2', '1.3']));
});
