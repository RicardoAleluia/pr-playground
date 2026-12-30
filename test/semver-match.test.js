import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/semver-match.js';

test('semver-match', () => {
  assert.equal(run(['^1.2.0', '1.9.0']), 'yes');
  assert.equal(run(['~1.2.0', '1.3.0']), 'no');
  assert.equal(run(['^0.2.3', '0.3.0']), 'no');
  assert.equal(run(['^1.2.3', '1.2.1']), 'no');
});

test('semver-match rejects bad input', () => {
  assert.throws(() => run(['1.2', '1.2.3']));
});
