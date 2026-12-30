import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/train-case.js';

test('train-case', () => {
  assert.equal(run(['content', 'type']), 'Content-Type');
  assert.equal(run(['xRequestId']), 'X-Request-Id');
});
