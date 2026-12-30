import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/npv.js';

test('npv', () => {
  assert.equal(run(['10', '-100', '110']), '0.00');
  assert.equal(run(['10', '-100', '55', '121']), '50.00');
});

test('npv rejects bad input', () => {
  assert.throws(() => run(['10']));
});
