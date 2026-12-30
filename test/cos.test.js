import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cos.js';

test('cos', () => {
  assert.equal(run(['60']), '0.5');
  assert.equal(run(['180']), '-1');
});

test('cos rejects bad input', () => {
  assert.throws(() => run(['a']));
});
