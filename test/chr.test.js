import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/chr.js';

test('chr', () => {
  assert.equal(run(['72', '105', '128640']), 'Hi🚀');
});

test('chr rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
