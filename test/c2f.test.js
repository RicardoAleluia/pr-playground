import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/c2f.js';

test('c2f', () => {
  assert.equal(run(['100']), '212');
  assert.equal(run(['-40']), '-40');
});

test('c2f rejects bad input', () => {
  assert.throws(() => run(['x']));
});
