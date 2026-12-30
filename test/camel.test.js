import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/camel.js';

test('camel', () => {
  assert.equal(run(['hello', 'big', 'world']), 'helloBigWorld');
  assert.equal(run(['snake_case']), 'snakeCase');
});
