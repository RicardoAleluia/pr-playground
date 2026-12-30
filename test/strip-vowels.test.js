import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/strip-vowels.js';

test('strip-vowels', () => {
  assert.equal(run(['Hello', 'World']), 'Hll Wrld');
});
