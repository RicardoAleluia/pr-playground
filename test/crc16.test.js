import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/crc16.js';

test('crc16', () => {
  assert.equal(run(['123456789']), '29b1');
});
