import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mach2kmh.js';

test('mach2kmh', () => {
  assert.equal(run(['2']), '2450.088');
});

test('mach2kmh rejects bad input', () => {
  assert.throws(() => run(['a']));
});
