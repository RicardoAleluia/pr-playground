import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/reverse-num.js';

test('reverse-num', () => {
  assert.equal(run(['1230']), '321');
  assert.equal(run(['-45']), '-54');
});

test('reverse-num rejects bad input', () => {
  assert.throws(() => run(['1.5']));
});
