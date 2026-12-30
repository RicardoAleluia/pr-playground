import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/geomean.js';

test('geomean', () => {
  assert.equal(run(['2', '8']), '4');
});

test('geomean rejects bad input', () => {
  assert.throws(() => run(['0', '1']));
});
