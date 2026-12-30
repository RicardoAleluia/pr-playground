import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/btu2kwh.js';

test('btu2kwh', () => {
  assert.equal(run(['12000']), '3.5169');
});

test('btu2kwh rejects bad input', () => {
  assert.throws(() => run(['a']));
});
