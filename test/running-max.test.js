import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/running-max.js';

test('running-max', () => {
  assert.equal(run(['3', '1', '4', '1', '5']), '3 3 4 4 5');
});

test('running-max rejects bad input', () => {
  assert.throws(() => run(['a']));
});
