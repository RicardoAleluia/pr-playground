import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/strip-ansi.js';

test('strip-ansi', () => {
  assert.equal(run(['\u001b[31mred\u001b[0m text']), 'red text');
});
