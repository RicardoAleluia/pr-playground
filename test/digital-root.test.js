import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/digital-root.js';

test('digital-root', () => {
  assert.equal(run(['9875']), '2');
});

test('digital-root rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
