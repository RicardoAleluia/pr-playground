import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hex2ansi.js';

test('hex2ansi', () => {
  assert.equal(run(['#ff0000']), '196');
  assert.equal(run(['#808080']), '244');
});

test('hex2ansi rejects bad input', () => {
  assert.throws(() => run(['red']));
});
