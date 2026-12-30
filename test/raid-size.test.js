import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/raid-size.js';

test('raid-size', () => {
  assert.equal(run(['5', '4', '2']), '6');
  assert.equal(run(['10', '4', '2']), '4');
});

test('raid-size rejects bad input', () => {
  assert.throws(() => run(['5', '2', '2']));
  assert.throws(() => run(['3', '4', '2']));
});
