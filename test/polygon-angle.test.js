import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/polygon-angle.js';

test('polygon-angle', () => {
  assert.equal(run(['6']), '120');
  assert.equal(run(['7']), '128.5714');
});

test('polygon-angle rejects bad input', () => {
  assert.throws(() => run(['2']));
});
