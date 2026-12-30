import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mbit2mb.js';

test('mbit2mb', () => {
  assert.equal(run(['100']), '12.5');
});

test('mbit2mb rejects bad input', () => {
  assert.throws(() => run(['a']));
});
