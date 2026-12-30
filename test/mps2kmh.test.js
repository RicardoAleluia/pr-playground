import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mps2kmh.js';

test('mps2kmh', () => {
  assert.equal(run(['10']), '36');
});

test('mps2kmh rejects bad input', () => {
  assert.throws(() => run(['a']));
});
