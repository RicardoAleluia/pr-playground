import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/harmonic.js';

test('harmonic', () => {
  assert.equal(run(['4']), '2.0833333333');
});

test('harmonic rejects bad input', () => {
  assert.throws(() => run(['0']));
});
