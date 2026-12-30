import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/unquote.js';

test('unquote', () => {
  assert.equal(run(['"hello"']), 'hello');
  assert.equal(run(["'hello"]), "'hello");
});
