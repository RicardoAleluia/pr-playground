import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/percent-change.js';

test('percent-change', () => {
  assert.equal(run(['80', '100']), '+25%');
  assert.equal(run(['100', '80']), '-20%');
});

test('percent-change rejects bad input', () => {
  assert.throws(() => run(['0', '5']));
});
