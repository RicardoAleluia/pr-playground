import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mime.js';

test('mime', () => {
  assert.equal(run(['Photo.JPG']), 'image/jpeg');
  assert.equal(run(['data.xyz']), 'application/octet-stream');
});
