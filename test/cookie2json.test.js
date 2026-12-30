import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cookie2json.js';

test('cookie2json', () => {
  assert.equal(run(['a=1; b=x=y']), '{"a":"1","b":"x=y"}');
});

test('cookie2json rejects bad input', () => {
  assert.throws(() => run([]));
});
