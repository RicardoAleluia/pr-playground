import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/progress.js';

test('progress', () => {
  assert.equal(run(['50']), '[##########..........] 50%');
});

test('progress rejects bad input', () => {
  assert.throws(() => run(['101']));
});
