import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/no-blank-lines.js';

test('no-blank-lines', () => {
  assert.equal(run(['a\n\n  \nb']), 'a\nb');
});
