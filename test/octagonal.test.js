import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/octagonal.js';

test('octagonal', () => {
  assert.equal(run(['5']), '1 8 21 40 65');
});

test('octagonal rejects bad input', () => {
  assert.throws(() => run(['0']));
});
