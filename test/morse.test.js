import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/morse.js';

test('morse', () => {
  assert.equal(run(['SOS', 'me']), '... --- ... / -- .');
});

test('morse rejects bad input', () => {
  assert.throws(() => run(['ç']));
});
