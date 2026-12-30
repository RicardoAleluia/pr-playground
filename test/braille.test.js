import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/braille.js';

test('braille', () => {
  assert.equal(run(['hello']), '⠓⠑⠇⠇⠕');
});
