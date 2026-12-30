import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hex2rgb.js';

test('hex2rgb', () => {
  assert.equal(run(['#ff8800']), 'rgb(255, 136, 0)');
});

test('hex2rgb rejects bad input', () => {
  assert.throws(() => run(['#fff']));
});
