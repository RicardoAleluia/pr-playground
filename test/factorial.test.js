import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/factorial.js';

test('factorial', () => {
  assert.equal(run(['5']), '120');
  assert.equal(run(['20']), '2432902008176640000');
});

test('factorial rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
