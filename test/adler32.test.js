import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/adler32.js';

test('adler32', () => {
  assert.equal(run(['Wikipedia']), '11e60398');
});
