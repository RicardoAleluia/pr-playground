import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/semver-bump.js';

test('semver-bump', () => {
  assert.equal(run(['minor', '1.2.3']), '1.3.0');
  assert.equal(run(['major', 'v1.2.3']), 'v2.0.0');
});

test('semver-bump rejects bad input', () => {
  assert.throws(() => run(['huge', '1.2.3']));
});
