import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/payback.js';

test('payback', () => {
  assert.equal(run(['1000', '250']), '4');
});

test('payback rejects bad input', () => {
  assert.throws(() => run(['1000']));
});
