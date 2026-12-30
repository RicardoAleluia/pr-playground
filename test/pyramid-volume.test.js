import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/pyramid-volume.js';

test('pyramid-volume', () => {
  assert.equal(run(['3', '4', '5']), '20');
});

test('pyramid-volume rejects bad input', () => {
  assert.throws(() => run(['3', '4']));
});
