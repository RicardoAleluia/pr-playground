import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/umask.js';

test('umask', () => {
  assert.equal(run(['022']), 'files: 644\nfolders: 755');
});

test('umask rejects bad input', () => {
  assert.throws(() => run(['99']));
});
