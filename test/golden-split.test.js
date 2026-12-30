import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/golden-split.js';

test('golden-split', () => {
  assert.equal(run(['100']), '61.80 38.20');
});

test('golden-split rejects bad input', () => {
  assert.throws(() => run(['0']));
});
