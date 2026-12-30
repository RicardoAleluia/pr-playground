import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/snake.js';

test('snake', () => {
  assert.equal(run(['Hello', 'World']), 'hello_world');
  assert.equal(run(['camelCase']), 'camel_case');
});
