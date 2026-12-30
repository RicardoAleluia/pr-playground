import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/kgf2n.js';

test('kgf2n', () => {
  assert.equal(run(['10']), '98.0665');
});

test('kgf2n rejects bad input', () => {
  assert.throws(() => run(['a']));
});
