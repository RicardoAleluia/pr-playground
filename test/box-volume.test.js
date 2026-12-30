import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/box-volume.js';

test('box-volume', () => {
  assert.equal(run(['2', '3', '4']), '24');
});

test('box-volume rejects bad input', () => {
  assert.throws(() => run(['2', '3']));
});
