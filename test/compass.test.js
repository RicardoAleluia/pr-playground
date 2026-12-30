import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/compass.js';

test('compass', () => {
  assert.equal(run(['90']), 'E');
  assert.equal(run(['350']), 'N');
  assert.equal(run(['-45']), 'NW');
});

test('compass rejects bad input', () => {
  assert.throws(() => run(['a']));
});
