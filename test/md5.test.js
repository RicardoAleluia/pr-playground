import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/md5.js';

test('md5', () => {
  assert.equal(run(['abc']), '900150983cd24fb0d6963f7d28e17f72');
});
