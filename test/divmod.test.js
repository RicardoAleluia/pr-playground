import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/divmod.js';

test('divmod', () => {
  assert.equal(run(['17', '5']), '3 remainder 2');
  assert.equal(run(['-7', '2']), '-4 remainder 1');
});

test('divmod rejects bad input', () => {
  assert.throws(() => run(['1', '0']));
});
