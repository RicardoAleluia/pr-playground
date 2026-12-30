import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/add-minutes.js';

test('add-minutes', () => {
  assert.equal(run(['23:45', '30']), '00:15');
  assert.equal(run(['00:10', '-20']), '23:50');
});

test('add-minutes rejects bad input', () => {
  assert.throws(() => run(['23:45']));
});
