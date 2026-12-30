import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/atbash.js';

test('atbash', () => {
  assert.equal(run(['Abc']), 'Zyx');
  assert.equal(run(['Zyx']), 'Abc');
});
