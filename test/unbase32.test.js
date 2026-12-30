import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/unbase32.js';

test('unbase32', () => {
  assert.equal(run(['MZXW6YTBOI======']), 'foobar');
});

test('unbase32 rejects bad input', () => {
  assert.throws(() => run(['1!']));
});
