import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/torus-volume.js';

test('torus-volume', () => {
  assert.equal(run(['2', '1']), '39.4784');
});

test('torus-volume rejects bad input', () => {
  assert.throws(() => run(['1', '2']));
});
