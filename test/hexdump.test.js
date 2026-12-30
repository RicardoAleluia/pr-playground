import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hexdump.js';

test('hexdump', () => {
  assert.equal(run(['Hi\n']), '0000  48 69 0a                                         Hi.');
});
