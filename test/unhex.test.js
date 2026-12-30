import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/unhex.js';

test('unhex', () => {
  assert.equal(run(['616263']), 'abc');
});

test('unhex rejects bad input', () => {
  assert.throws(() => run(['6g']));
});
