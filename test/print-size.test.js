import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/print-size.js';

test('print-size', () => {
  assert.equal(run(['3000', '1500', '300']), '25.4 x 12.7');
});

test('print-size rejects bad input', () => {
  assert.throws(() => run(['3000', '1500']));
});
