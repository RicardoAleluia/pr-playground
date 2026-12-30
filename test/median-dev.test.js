import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/median-dev.js';

test('median-dev', () => {
  assert.equal(run(['1', '1', '2', '2', '4', '6', '9']), '1');
});

test('median-dev rejects bad input', () => {
  assert.throws(() => run(['a']));
});
