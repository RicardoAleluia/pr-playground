import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/kg2lb.js';

test('kg2lb', () => {
  assert.equal(run(['80']), '176.37');
});

test('kg2lb rejects bad input', () => {
  assert.throws(() => run(['x']));
});
