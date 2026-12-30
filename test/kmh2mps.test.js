import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/kmh2mps.js';

test('kmh2mps', () => {
  assert.equal(run(['36']), '10');
});

test('kmh2mps rejects bad input', () => {
  assert.throws(() => run(['a']));
});
