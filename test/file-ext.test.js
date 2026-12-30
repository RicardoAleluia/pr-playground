import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/file-ext.js';

test('file-ext', () => {
  assert.equal(run(['photo.final.jpg']), 'jpg');
  assert.equal(run(['.gitignore']), 'none');
});
