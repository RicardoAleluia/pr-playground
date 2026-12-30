import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/text2bin.js';

test('text2bin', () => {
  assert.equal(run(['Hi']), '01001000 01101001');
});
