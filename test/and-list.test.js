import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/and-list.js';

test('and-list', () => {
  assert.equal(run(['tea', 'milk', 'sugar']), 'tea, milk, and sugar');
  assert.equal(run(['tea', 'milk']), 'tea and milk');
});
