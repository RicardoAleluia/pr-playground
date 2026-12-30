import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/lc-resonance.js';

test('lc-resonance', () => {
  assert.equal(run(['10', '10']), '503.29');
});

test('lc-resonance rejects bad input', () => {
  assert.throws(() => run(['10']));
});
