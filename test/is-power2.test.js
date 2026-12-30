import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-power2.js';

test('is-power2', () => {
  assert.equal(run(['1024']), 'yes');
  assert.equal(run(['1000']), 'no');
});

test('is-power2 rejects bad input', () => {
  assert.throws(() => run(['0']));
});
