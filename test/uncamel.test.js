import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/uncamel.js';

test('uncamel', () => {
  assert.equal(run(['parseHTTPResponse']), 'parse http response');
});
