import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rank.js';

test('rank', () => {
  assert.equal(run(['50', '80', '80', '20']), '3 1 1 4');
});

test('rank rejects bad input', () => {
  assert.throws(() => run(['a']));
});
