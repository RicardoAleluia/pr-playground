import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bit-length.js';

test('bit-length', () => {
  assert.equal(run(['255']), '8');
  assert.equal(run(['256']), '9');
});

test('bit-length rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
