import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/kmh2kn.js';

test('kmh2kn', () => {
  assert.equal(run(['37.04']), '20');
});

test('kmh2kn rejects bad input', () => {
  assert.throws(() => run(['a']));
});
