import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/regex-escape.js';

test('regex-escape', () => {
  assert.equal(run(['1+1=2?']), '1\\+1=2\\?');
});
