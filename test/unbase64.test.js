import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/unbase64.js';

test('unbase64', () => {
  assert.equal(run(['aGVsbG8=']), 'hello');
});
