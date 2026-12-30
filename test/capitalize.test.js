import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/capitalize.js';

test('capitalize', () => {
  assert.equal(run(['hELLO', 'World']), 'Hello world');
});
