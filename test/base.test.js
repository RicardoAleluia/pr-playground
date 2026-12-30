import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/base.js';

test('base', () => {
  assert.equal(run(['16', '2', 'ff']), '11111111');
  assert.equal(run(['10', '36', '35']), 'z');
});

test('base rejects bad input', () => {
  assert.throws(() => run(['2', '10', '102']));
});
