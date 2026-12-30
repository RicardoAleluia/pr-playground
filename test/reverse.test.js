import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/reverse.js';

test('reverse', () => {
  assert.equal(run(['abc']), 'cba');
  assert.equal(run(['olá']), 'álo');
});
