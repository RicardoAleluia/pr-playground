import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/isqrt.js';

test('isqrt', () => {
  assert.equal(run(['17']), '4');
  assert.equal(run(['1000000000000000000000000']), '1000000000000');
});

test('isqrt rejects bad input', () => {
  assert.throws(() => run(['-4']));
});
