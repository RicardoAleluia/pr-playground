import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/punctuation.js';

test('punctuation', () => {
  assert.equal(run(['Hi, there! (ok)']), '4');
});
