import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/json2query.js';

test('json2query', () => {
  assert.equal(run(['{"q": "two words", "page": 2}']), 'q=two+words&page=2');
});

test('json2query rejects bad input', () => {
  assert.throws(() => run(['{"a": {}}']));
  assert.throws(() => run(['a']));
});
