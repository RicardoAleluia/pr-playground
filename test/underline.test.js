import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/underline.js';

test('underline', () => {
  assert.equal(run(['Title']), 'Title\n=====');
});
