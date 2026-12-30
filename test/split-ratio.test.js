import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/split-ratio.js';

test('split-ratio', () => {
  assert.equal(run(['100', '2', '3']), '40.00 60.00');
  assert.equal(run(['100', '1', '1', '1']), '33.33 33.34 33.33');
});

test('split-ratio rejects bad input', () => {
  assert.throws(() => run(['100']));
});
