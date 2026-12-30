import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/zip.js';

test('zip', () => {
  assert.equal(run(['a,b', '1,2']), 'a=1 b=2');
});

test('zip rejects bad input', () => {
  assert.throws(() => run(['a,b', '1']));
});
