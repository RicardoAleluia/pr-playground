import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/median.js';

test('median', () => {
  assert.equal(run(['3', '1', '10']), '3');
  assert.equal(run(['1', '2', '3', '4']), '2.5');
});

test('median rejects bad input', () => {
  assert.throws(() => run([]));
});
