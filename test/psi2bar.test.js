import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/psi2bar.js';

test('psi2bar', () => {
  assert.equal(run(['32']), '2.2063');
});

test('psi2bar rejects bad input', () => {
  assert.throws(() => run(['a']));
});
