import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/nib.js';

test('nib', () => {
  assert.equal(run(['0002', '0123', '1234', '5678', '9015', '4']), 'valid');
  assert.equal(run(['0002', '0123', '1234', '5678', '9015', '5']), 'invalid');
});

test('nib rejects bad input', () => {
  assert.throws(() => run(['123']));
});
