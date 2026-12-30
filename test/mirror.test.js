import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mirror.js';

test('mirror', () => {
  assert.equal(run(['abc']), 'abccba');
});
