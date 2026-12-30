import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/dot-case.js';

test('dot-case', () => {
  assert.equal(run(['Hello bigWorld']), 'hello.big.world');
});
