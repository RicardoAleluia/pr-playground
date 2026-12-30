import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cagr.js';

test('cagr', () => {
  assert.equal(run(['100', '121', '2']), '10%');
});

test('cagr rejects bad input', () => {
  assert.throws(() => run(['100', '121']));
});
