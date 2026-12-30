import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/float-bits.js';

test('float-bits', () => {
  assert.equal(run(['1']), '0 01111111 00000000000000000000000');
  assert.equal(run(['-2.5']), '1 10000000 01000000000000000000000');
});

test('float-bits rejects bad input', () => {
  assert.throws(() => run(['a']));
});
