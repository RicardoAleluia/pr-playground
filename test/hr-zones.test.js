import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hr-zones.js';

test('hr-zones', () => {
  assert.equal(run(['20']), 'zone 1: 100-120\nzone 2: 120-140\nzone 3: 140-160\nzone 4: 160-180\nzone 5: 180-200');
});

test('hr-zones rejects bad input', () => {
  assert.throws(() => run(['0']));
});
