import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/log.js';

test('log', () => {
  assert.equal(run(['1']), '0');
  assert.equal(run(['8', '2']), '3');
});

test('log rejects bad input', () => {
  assert.throws(() => run(['0']));
  assert.throws(() => run(['8', '1']));
});
