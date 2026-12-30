import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rule.js';

test('rule', () => {
  assert.equal(run(['5']), '-----');
  assert.equal(run(['3', '=']), '===');
});

test('rule rejects bad input', () => {
  assert.throws(() => run(['x']));
});
