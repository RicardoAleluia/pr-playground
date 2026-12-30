import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bpm2ms.js';

test('bpm2ms', () => {
  assert.equal(run(['120']), '500 250 125');
});

test('bpm2ms rejects bad input', () => {
  assert.throws(() => run(['0']));
});
