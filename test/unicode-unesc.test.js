import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/unicode-unesc.js';

test('unicode-unesc', () => {
  assert.equal(run(['ol\\u00e1']), 'olá');
});
