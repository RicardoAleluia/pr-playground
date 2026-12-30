import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rpn.js';

test('rpn', () => {
  assert.equal(run(['3', '4', '+', '2', 'x']), '14');
  assert.equal(run(['10', '2', '/']), '5');
});

test('rpn rejects bad input', () => {
  assert.throws(() => run(['1', '+']));
  assert.throws(() => run(['1', '2']));
});
