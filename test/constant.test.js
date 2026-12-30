import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/constant.js';

test('constant', () => {
  assert.equal(run(['max', 'size']), 'MAX_SIZE');
  assert.equal(run(['maxSize']), 'MAX_SIZE');
});
