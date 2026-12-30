import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/strip-punct.js';

test('strip-punct', () => {
  assert.equal(run(['Hi, there! (ok)']), 'Hi there ok');
});
