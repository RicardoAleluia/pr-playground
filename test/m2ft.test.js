import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/m2ft.js';

test('m2ft', () => {
  assert.equal(run(['10']), '32.81');
});

test('m2ft rejects bad input', () => {
  assert.throws(() => run(['x']));
});
