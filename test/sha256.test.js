import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sha256.js';

test('sha256', () => {
  assert.equal(run(['abc']), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
});
