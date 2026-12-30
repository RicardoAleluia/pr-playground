import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rain-volume.js';

test('rain-volume', () => {
  assert.equal(run(['120', '5']), '600');
});

test('rain-volume rejects bad input', () => {
  assert.throws(() => run(['120']));
});
