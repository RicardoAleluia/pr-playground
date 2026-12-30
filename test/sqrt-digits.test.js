import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sqrt-digits.js';

test('sqrt-digits', () => {
  assert.equal(run(['2', '20']), '1.41421356237309504880');
  assert.equal(run(['9', '0']), '3');
});

test('sqrt-digits rejects bad input', () => {
  assert.throws(() => run(['2']));
});
