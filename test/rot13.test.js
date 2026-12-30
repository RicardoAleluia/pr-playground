import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rot13.js';

test('rot13', () => {
  assert.equal(run(['Hello']), 'Uryyb');
  assert.equal(run(['Uryyb']), 'Hello');
});
