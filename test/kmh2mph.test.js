import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/kmh2mph.js';

test('kmh2mph', () => {
  assert.equal(run(['100']), '62.1371');
});

test('kmh2mph rejects bad input', () => {
  assert.throws(() => run(['a']));
});
