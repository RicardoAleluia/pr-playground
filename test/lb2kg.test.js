import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/lb2kg.js';

test('lb2kg', () => {
  assert.equal(run(['150']), '68.04');
});

test('lb2kg rejects bad input', () => {
  assert.throws(() => run(['x']));
});
