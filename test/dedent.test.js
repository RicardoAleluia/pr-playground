import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/dedent.js';

test('dedent', () => {
  assert.equal(run(['  a\n    b']), 'a\n  b');
});
