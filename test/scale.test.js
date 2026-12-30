import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/scale.js';

test('scale', () => {
  assert.equal(run(['C']), 'C D E F G A B');
  assert.equal(run(['A', 'minor']), 'A B C D E F G');
});

test('scale rejects bad input', () => {
  assert.throws(() => run(['X']));
});
