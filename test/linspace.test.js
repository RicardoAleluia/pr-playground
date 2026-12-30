import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/linspace.js';

test('linspace', () => {
  assert.equal(run(['0', '1', '5']), '0 0.25 0.5 0.75 1');
});

test('linspace rejects bad input', () => {
  assert.throws(() => run(['0', '1', '1']));
});
