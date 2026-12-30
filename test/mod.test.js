import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mod.js';

test('mod', () => {
  assert.equal(run(['17', '5']), '2');
  assert.equal(run(['-1', '7']), '6');
});

test('mod rejects bad input', () => {
  assert.throws(() => run(['1', '0']));
});
