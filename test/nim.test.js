import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/nim.js';

test('nim', () => {
  assert.equal(run(['3', '4', '5']), 'take 2 from pile 1');
  assert.equal(run(['1', '1']), 'no winning move');
});

test('nim rejects bad input', () => {
  assert.throws(() => run(['0']));
});
