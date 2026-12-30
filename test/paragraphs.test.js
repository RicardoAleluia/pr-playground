import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/paragraphs.js';

test('paragraphs', () => {
  assert.equal(run(['one\ntwo\n\nthree']), '2');
});
