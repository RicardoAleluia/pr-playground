import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/query2json.js';

test('query2json', () => {
  assert.equal(run(['a=1&b=two%20words']), '{"a":"1","b":"two words"}');
  assert.equal(run(['https://a.com/?q=x']), '{"q":"x"}');
});

test('query2json rejects bad input', () => {
  assert.throws(() => run([]));
});
