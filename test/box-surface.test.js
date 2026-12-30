import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/box-surface.js';

test('box-surface', () => {
  assert.equal(run(['2', '3', '4']), '52');
});

test('box-surface rejects bad input', () => {
  assert.throws(() => run(['2', '3']));
});
