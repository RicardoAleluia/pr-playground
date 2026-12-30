import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/fall-time.js';

test('fall-time', () => {
  assert.equal(run(['4.903325']), '1');
});

test('fall-time rejects bad input', () => {
  assert.throws(() => run(['0']));
});
