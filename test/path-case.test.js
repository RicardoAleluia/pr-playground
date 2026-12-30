import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/path-case.js';

test('path-case', () => {
  assert.equal(run(['Hello bigWorld']), 'hello/big/world');
});
