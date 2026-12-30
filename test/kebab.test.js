import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/kebab.js';

test('kebab', () => {
  assert.equal(run(['Hello', 'World']), 'hello-world');
  assert.equal(run(['camelCase']), 'camel-case');
});
