import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/third-side.js';

test('third-side', () => {
  assert.equal(run(['3', '4', '90']), '5');
});

test('third-side rejects bad input', () => {
  assert.throws(() => run(['3', '4', '180']));
});
