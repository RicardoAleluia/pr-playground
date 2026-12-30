import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ada-case.js';

test('ada-case', () => {
  assert.equal(run(['hello bigWorld']), 'Hello_Big_World');
});
