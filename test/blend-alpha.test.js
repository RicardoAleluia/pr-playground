import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/blend-alpha.js';

test('blend-alpha', () => {
  assert.equal(run(['#000000', '20', '#ffffff']), '#cccccc');
});

test('blend-alpha rejects bad input', () => {
  assert.throws(() => run(['#000000', '20']));
});
