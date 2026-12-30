import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/flat-case.js';

test('flat-case', () => {
  assert.equal(run(['Hello Big-World']), 'hellobigworld');
});
