import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/stdev.js';

test('stdev', () => {
  assert.equal(run(['2', '4', '4', '4', '5', '5', '7', '9']), '2');
});

test('stdev rejects bad input', () => {
  assert.throws(() => run([]));
});
