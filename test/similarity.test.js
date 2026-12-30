import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/similarity.js';

test('similarity', () => {
  assert.equal(run(['night', 'nacht']), '25%');
  assert.equal(run(['same', 'same']), '100%');
});

test('similarity rejects bad input', () => {
  assert.throws(() => run(['a', 'b']));
});
