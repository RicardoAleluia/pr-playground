import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mersenne.js';

test('mersenne', () => {
  assert.equal(run(['13']), 'yes');
  assert.equal(run(['11']), 'no');
});

test('mersenne rejects bad input', () => {
  assert.throws(() => run(['0']));
});
