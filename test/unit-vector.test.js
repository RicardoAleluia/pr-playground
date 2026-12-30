import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/unit-vector.js';

test('unit-vector', () => {
  assert.equal(run(['3,4']), '0.6,0.8');
});

test('unit-vector rejects bad input', () => {
  assert.throws(() => run(['0,0']));
});
