import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/kn2kmh.js';

test('kn2kmh', () => {
  assert.equal(run(['20']), '37.04');
});

test('kn2kmh rejects bad input', () => {
  assert.throws(() => run(['a']));
});
