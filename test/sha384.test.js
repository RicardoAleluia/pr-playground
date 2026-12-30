import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sha384.js';

test('sha384', () => {
  assert.equal(run(['abc']), 'cb00753f45a35e8bb5a03d699ac65007272c32ab0eded1631a8b605a43ff5bed8086072ba1e7cc2358baeca134c825a7');
});
