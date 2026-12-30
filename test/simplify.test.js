import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/simplify.js';

test('simplify', () => {
  assert.equal(run(['6/8']), '3/4');
  assert.equal(run(['-10/5']), '-2');
});

test('simplify rejects bad input', () => {
  assert.throws(() => run(['1/0']));
  assert.throws(() => run(['abc']));
});
