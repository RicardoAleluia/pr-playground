import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/acre2ha.js';

test('acre2ha', () => {
  assert.equal(run(['10']), '4.0469');
});

test('acre2ha rejects bad input', () => {
  assert.throws(() => run(['a']));
});
