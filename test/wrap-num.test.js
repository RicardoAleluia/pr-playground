import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/wrap-num.js';

test('wrap-num', () => {
  assert.equal(run(['0', '360', '370']), '10');
  assert.equal(run(['0', '360', '-90']), '270');
});

test('wrap-num rejects bad input', () => {
  assert.throws(() => run(['5', '5', '1']));
});
