import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/checkerboard.js';

test('checkerboard', () => {
  assert.equal(run(['3']), '#.#\n.#.\n#.#');
});

test('checkerboard rejects bad input', () => {
  assert.throws(() => run(['0']));
});
