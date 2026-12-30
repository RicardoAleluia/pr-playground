import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/trim-lines.js';

test('trim-lines', () => {
  assert.equal(run(['  a \n b']), 'a\nb');
});
