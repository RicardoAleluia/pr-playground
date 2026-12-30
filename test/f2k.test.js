import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/f2k.js';

test('f2k', () => {
  assert.equal(run(['32']), '273.15');
  assert.equal(run(['212']), '373.15');
});

test('f2k rejects bad input', () => {
  assert.throws(() => run(['a']));
});
