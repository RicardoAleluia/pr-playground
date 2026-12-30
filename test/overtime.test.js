import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/overtime.js';

test('overtime', () => {
  assert.equal(run(['45', '10']), '475.00');
  assert.equal(run(['30', '10']), '300.00');
});

test('overtime rejects bad input', () => {
  assert.throws(() => run(['45']));
});
