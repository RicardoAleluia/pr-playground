import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mock-case.js';

test('mock-case', () => {
  assert.equal(run(['hello', 'world']), 'hElLo WoRlD');
});
