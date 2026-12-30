import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/crc32.js';

test('crc32', () => {
  assert.equal(run(['123456789']), 'cbf43926');
});
