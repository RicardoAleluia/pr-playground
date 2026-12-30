import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/pascal.js';

test('pascal', () => {
  assert.equal(run(['hello', 'big', 'world']), 'HelloBigWorld');
  assert.equal(run(['snake_case']), 'SnakeCase');
});
