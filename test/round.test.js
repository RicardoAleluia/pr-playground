import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/round.js';

test('round', () => {
  assert.equal(run(['1.005', '2']), '1.01');
  assert.equal(run(['-2.5']), '-3');
});

test('round rejects bad input', () => {
  assert.throws(() => run(['a']));
  assert.throws(() => run(['1', '-1']));
});
