import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/split-bill.js';

test('split-bill', () => {
  assert.equal(run(['100', '3']), '1 x 33.34\n2 x 33.33');
  assert.equal(run(['90', '3']), '3 x 30.00');
});

test('split-bill rejects bad input', () => {
  assert.throws(() => run(['100', '0']));
});
