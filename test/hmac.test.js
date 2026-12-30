import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hmac.js';

test('hmac', () => {
  assert.equal(run(['key', 'The', 'quick', 'brown', 'fox', 'jumps', 'over', 'the', 'lazy', 'dog']), 'f7bc83f430538424b13298e6aa6fb143ef4d59a14946175997479dbc2d1a3cd8');
});

test('hmac rejects bad input', () => {
  assert.throws(() => run([]));
});
