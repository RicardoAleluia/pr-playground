import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hex.js';

test('hex', () => {
  assert.equal(run(['abc']), '616263');
});
