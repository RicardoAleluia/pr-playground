import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/totient.js';

test('totient', () => {
  assert.equal(run(['36']), '12');
  assert.equal(run(['7']), '6');
});

test('totient rejects bad input', () => {
  assert.throws(() => run(['0']));
});
