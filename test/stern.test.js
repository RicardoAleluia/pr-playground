import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/stern.js';

test('stern', () => {
  assert.equal(run(['10']), '0 1 1 2 1 3 2 3 1 4');
});

test('stern rejects bad input', () => {
  assert.throws(() => run(['0']));
});
