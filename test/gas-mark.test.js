import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/gas-mark.js';

test('gas-mark', () => {
  assert.equal(run(['4']), '180');
});

test('gas-mark rejects bad input', () => {
  assert.throws(() => run(['12']));
});
