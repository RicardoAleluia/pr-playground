import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/reverse-lines.js';

test('reverse-lines', () => {
  assert.equal(run(['a\nb\nc']), 'c\nb\na');
});
