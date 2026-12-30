import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hosts-prefix.js';

test('hosts-prefix', () => {
  assert.equal(run(['50']), '/26');
  assert.equal(run(['254']), '/24');
});

test('hosts-prefix rejects bad input', () => {
  assert.throws(() => run(['0']));
});
