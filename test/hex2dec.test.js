import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hex2dec.js';

test('hex2dec', () => {
  assert.equal(run(['ff']), '255');
  assert.equal(run(['0xFF']), '255');
});

test('hex2dec rejects bad input', () => {
  assert.throws(() => run(['xyz']));
});
