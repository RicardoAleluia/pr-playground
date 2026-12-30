import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sudoku-check.js';

test('sudoku-check', () => {
  assert.equal(run(['534678912672195348198342567859761423426853791713924856961537284287419635345286179']), 'valid');
  assert.equal(run(['534678912672195348198342567859761423426853791713924856961537284287419635345286197']), 'invalid');
});

test('sudoku-check rejects bad input', () => {
  assert.throws(() => run(['123']));
});
