import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/scrabble.js';

test('scrabble', () => {
  assert.equal(run(['quiz']), '22');
  assert.equal(run(['cabbage']), '14');
});

test('scrabble rejects bad input', () => {
  assert.throws(() => run(['123']));
});
