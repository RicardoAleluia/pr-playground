import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/pascal-tri.js';

test('pascal-tri', () => {
  assert.equal(run(['4']), '1\n1 1\n1 2 1\n1 3 3 1');
});

test('pascal-tri rejects bad input', () => {
  assert.throws(() => run(['0']));
});
