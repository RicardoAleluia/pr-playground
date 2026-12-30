import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cone-volume.js';

test('cone-volume', () => {
  assert.equal(run(['1', '3']), '3.1416');
});

test('cone-volume rejects bad input', () => {
  assert.throws(() => run(['1']));
});
