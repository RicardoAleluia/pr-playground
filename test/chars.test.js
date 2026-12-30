import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/chars.js';

test('chars', () => {
  assert.equal(run(['abc']), '3');
  assert.equal(run(['a', 'b']), '3');
});
