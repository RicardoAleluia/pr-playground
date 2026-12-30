import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/throw-range.js';

test('throw-range', () => {
  assert.equal(run(['10', '45']), '10.2');
  assert.equal(run(['20', '30']), '35.32');
});

test('throw-range rejects bad input', () => {
  assert.throws(() => run(['10', '95']));
});
