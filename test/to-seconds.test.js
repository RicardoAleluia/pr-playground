import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/to-seconds.js';

test('to-seconds', () => {
  assert.equal(run(['1h30m']), '5400');
  assert.equal(run(['1:30:05']), '5405');
});

test('to-seconds rejects bad input', () => {
  assert.throws(() => run(['soon']));
});
