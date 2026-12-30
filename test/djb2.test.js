import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/djb2.js';

test('djb2', () => {
  assert.equal(run(['a']), '177670');
  assert.equal(run(['']), '5381');
});
