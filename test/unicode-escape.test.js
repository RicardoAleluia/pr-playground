import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/unicode-escape.js';

test('unicode-escape', () => {
  assert.equal(run(['olá']), 'ol\\u00e1');
});
