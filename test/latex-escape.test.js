import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/latex-escape.js';

test('latex-escape', () => {
  assert.equal(run(['50%', 'of', 'a_b']), '50\\% of a\\_b');
});
