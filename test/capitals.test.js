import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/capitals.js';

test('capitals', () => {
  assert.equal(run(['Hello World ÁB']), '4');
});
