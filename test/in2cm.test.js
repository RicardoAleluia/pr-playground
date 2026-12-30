import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/in2cm.js';

test('in2cm', () => {
  assert.equal(run(['10']), '25.4');
});

test('in2cm rejects bad input', () => {
  assert.throws(() => run(['x']));
});
