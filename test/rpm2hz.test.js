import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rpm2hz.js';

test('rpm2hz', () => {
  assert.equal(run(['3000']), '50');
});

test('rpm2hz rejects bad input', () => {
  assert.throws(() => run(['a']));
});
